from fastapi import APIRouter, Depends
from pydantic import BaseModel
from datetime import datetime

from app.models.notificacion import Notificacion, TipoNotificacion
from app.models.usuario import Usuario
from app.middlewares.auth import require_docente_or_alumno

router = APIRouter(prefix="/notificaciones", tags=["notificaciones"])


class NotificacionOut(BaseModel):
    id: str
    solicitud_id: str
    tipo: TipoNotificacion
    mensaje: str
    leida: bool
    creada_en: datetime


@router.get("/", response_model=list[NotificacionOut])
async def mis_notificaciones(usuario: Usuario = Depends(require_docente_or_alumno)):
    notifs = await Notificacion.find(Notificacion.usuario_id == usuario.id).sort("-creada_en").to_list()
    return [NotificacionOut(id=str(n.id), solicitud_id=str(n.solicitud_id), **n.model_dump(exclude={"id", "solicitud_id", "usuario_id"})) for n in notifs]


@router.patch("/{notif_id}/leer", response_model=NotificacionOut)
async def marcar_leida(notif_id: str, usuario: Usuario = Depends(require_docente_or_alumno)):
    from fastapi import HTTPException, status
    notif = await Notificacion.get(notif_id)
    if not notif or notif.usuario_id != usuario.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notificación no encontrada")
    notif.leida = True
    await notif.save()
    return NotificacionOut(id=str(notif.id), solicitud_id=str(notif.solicitud_id), **notif.model_dump(exclude={"id", "solicitud_id", "usuario_id"}))
