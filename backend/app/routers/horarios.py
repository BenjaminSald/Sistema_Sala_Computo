from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel

from app.models.horario import Horario, EstadoHorario
from app.models.usuario import Usuario
from app.middlewares.auth import require_admin, require_any

router = APIRouter(prefix="/horarios", tags=["horarios"])


class HorarioIn(BaseModel):
    sala_id: str
    materia: str
    docente_responsable: str
    grupo: str
    inicio: datetime
    fin: datetime
    estado: EstadoHorario = EstadoHorario.activo


class HorarioOut(BaseModel):
    id: str
    sala_id: str
    materia: str
    docente_responsable: str
    grupo: str
    inicio: datetime
    fin: datetime
    estado: EstadoHorario


@router.get("/sala/{sala_id}", response_model=list[HorarioOut], dependencies=[Depends(require_any)])
async def horarios_por_sala(sala_id: str, inicio: datetime = None, fin: datetime = None):
    from beanie import PydanticObjectId
    query = Horario.find(Horario.sala_id == PydanticObjectId(sala_id))
    if inicio:
        query = query.find(Horario.inicio >= inicio)
    if fin:
        query = query.find(Horario.fin <= fin)
    horarios = await query.to_list()
    return [HorarioOut(id=str(h.id), sala_id=str(h.sala_id), **h.model_dump(exclude={"id", "sala_id", "creado_por"})) for h in horarios]


@router.post("/", response_model=HorarioOut, status_code=status.HTTP_201_CREATED)
async def crear_horario(body: HorarioIn, usuario: Usuario = Depends(require_admin)):
    from beanie import PydanticObjectId
    if body.inicio >= body.fin:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="inicio debe ser anterior a fin")
    conflicto = await Horario.find_one(
        Horario.sala_id == PydanticObjectId(body.sala_id),
        Horario.inicio < body.fin,
        Horario.fin > body.inicio,
    )
    if conflicto:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Conflicto de horario en esa sala")
    horario = Horario(
        sala_id=PydanticObjectId(body.sala_id),
        materia=body.materia,
        docente_responsable=body.docente_responsable,
        grupo=body.grupo,
        inicio=body.inicio,
        fin=body.fin,
        estado=body.estado,
        creado_por=usuario.id,
    )
    await horario.insert()
    return HorarioOut(id=str(horario.id), sala_id=str(horario.sala_id), **horario.model_dump(exclude={"id", "sala_id", "creado_por"}))


@router.delete("/{horario_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(require_admin)])
async def eliminar_horario(horario_id: str):
    horario = await Horario.get(horario_id)
    if not horario:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Horario no encontrado")
    await horario.delete()
