from datetime import datetime
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel

from app.models.solicitud import Solicitud, TipoSolicitud, EstadoSolicitud
from app.models.notificacion import Notificacion, TipoNotificacion
from app.models.usuario import Usuario, Rol
from app.models.horario import Horario
from app.middlewares.auth import require_admin, require_docente_or_alumno, require_any

router = APIRouter(prefix="/solicitudes", tags=["solicitudes"])


class SolicitudIn(BaseModel):
    sala_id: str
    tipo: TipoSolicitud
    materia: str
    docente_responsable: str
    grupo: str
    inicio: datetime
    fin: datetime
    equipo_numero: Optional[int] = None


class SolicitudOut(BaseModel):
    id: str
    usuario_id: str
    sala_id: str
    tipo: TipoSolicitud
    materia: str
    docente_responsable: str
    grupo: str
    inicio: datetime
    fin: datetime
    equipo_numero: Optional[int]
    estado: EstadoSolicitud
    motivo_rechazo: Optional[str]
    creada_en: datetime


class DecisionIn(BaseModel):
    aprobada: bool
    motivo_rechazo: Optional[str] = None


def _to_out(s: Solicitud) -> SolicitudOut:
    return SolicitudOut(
        id=str(s.id),
        usuario_id=str(s.usuario_id),
        sala_id=str(s.sala_id),
        tipo=s.tipo,
        materia=s.materia,
        docente_responsable=s.docente_responsable,
        grupo=s.grupo,
        inicio=s.inicio,
        fin=s.fin,
        equipo_numero=s.equipo_numero,
        estado=s.estado,
        motivo_rechazo=s.motivo_rechazo,
        creada_en=s.creada_en,
    )


@router.post("/", response_model=SolicitudOut, status_code=status.HTTP_201_CREATED)
async def crear_solicitud(body: SolicitudIn, usuario: Usuario = Depends(require_docente_or_alumno)):
    from beanie import PydanticObjectId

    if body.tipo == TipoSolicitud.sala_completa and usuario.rol == Rol.alumno:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Alumnos solo pueden hacer solicitudes individuales")
    if body.tipo == TipoSolicitud.presencia_individual and body.equipo_numero is None:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Debes indicar el número de máquina")

    conflicto = await Solicitud.find_one(
        Solicitud.sala_id == PydanticObjectId(body.sala_id),
        Solicitud.inicio < body.fin,
        Solicitud.fin > body.inicio,
        Solicitud.estado == EstadoSolicitud.aprobada,
    )
    if conflicto:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Ya existe una solicitud aprobada en ese horario")

    horario_prioritario = await Horario.find_one(
        Horario.sala_id == PydanticObjectId(body.sala_id),
        Horario.inicio < body.fin,
        Horario.fin > body.inicio,
    )

    solicitud = Solicitud(
        usuario_id=usuario.id,
        sala_id=PydanticObjectId(body.sala_id),
        tipo=body.tipo,
        materia=body.materia,
        docente_responsable=body.docente_responsable,
        grupo=body.grupo,
        inicio=body.inicio,
        fin=body.fin,
        equipo_numero=body.equipo_numero,
    )
    await solicitud.insert()
    return _to_out(solicitud)


@router.get("/mis", response_model=list[SolicitudOut])
async def mis_solicitudes(usuario: Usuario = Depends(require_docente_or_alumno)):
    solicitudes = await Solicitud.find(Solicitud.usuario_id == usuario.id).sort("-creada_en").to_list()
    return [_to_out(s) for s in solicitudes]


@router.get("/", response_model=list[SolicitudOut], dependencies=[Depends(require_admin)])
async def listar_todas(estado: Optional[EstadoSolicitud] = None):
    query = Solicitud.find()
    if estado:
        query = query.find(Solicitud.estado == estado)
    solicitudes = await query.sort("-creada_en").to_list()
    return [_to_out(s) for s in solicitudes]


@router.patch("/{solicitud_id}/decision", response_model=SolicitudOut, dependencies=[Depends(require_admin)])
async def decidir_solicitud(solicitud_id: str, body: DecisionIn):
    solicitud = await Solicitud.get(solicitud_id)
    if not solicitud:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Solicitud no encontrada")
    if solicitud.estado != EstadoSolicitud.pendiente:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="La solicitud ya fue procesada")

    solicitud.estado = EstadoSolicitud.aprobada if body.aprobada else EstadoSolicitud.rechazada
    if not body.aprobada:
        solicitud.motivo_rechazo = body.motivo_rechazo
    await solicitud.save()

    tipo_notif = TipoNotificacion.aprobada if body.aprobada else TipoNotificacion.rechazada
    mensaje = "Tu solicitud fue aprobada." if body.aprobada else f"Tu solicitud fue rechazada: {body.motivo_rechazo or ''}"
    notif = Notificacion(usuario_id=solicitud.usuario_id, solicitud_id=solicitud.id, tipo=tipo_notif, mensaje=mensaje)
    await notif.insert()

    return _to_out(solicitud)


@router.patch("/{solicitud_id}/cancelar", response_model=SolicitudOut)
async def cancelar_solicitud(solicitud_id: str, usuario: Usuario = Depends(require_any)):
    solicitud = await Solicitud.get(solicitud_id)
    if not solicitud:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Solicitud no encontrada")
    if usuario.rol != Rol.admin and solicitud.usuario_id != usuario.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No puedes cancelar esta solicitud")
    if solicitud.estado not in [EstadoSolicitud.pendiente, EstadoSolicitud.aprobada]:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="No se puede cancelar en este estado")
    solicitud.estado = EstadoSolicitud.cancelada
    await solicitud.save()

    notif = Notificacion(
        usuario_id=solicitud.usuario_id,
        solicitud_id=solicitud.id,
        tipo=TipoNotificacion.cancelada,
        mensaje="Tu solicitud fue cancelada.",
    )
    await notif.insert()

    return _to_out(solicitud)
