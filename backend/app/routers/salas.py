from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel

from app.models.sala import Sala
from app.middlewares.auth import require_admin, require_any

router = APIRouter(prefix="/salas", tags=["salas"])


class SalaIn(BaseModel):
    nombre: str
    edificio: str
    capacidad: int
    calendario_publico: bool = True


class SalaOut(BaseModel):
    id: str
    nombre: str
    edificio: str
    capacidad: int
    calendario_publico: bool
    activa: bool


@router.get("/", response_model=list[SalaOut], dependencies=[Depends(require_any)])
async def listar_salas():
    salas = await Sala.find(Sala.activa == True).to_list()
    return [SalaOut(id=str(s.id), **s.model_dump(exclude={"id"})) for s in salas]


@router.post("/", response_model=SalaOut, status_code=status.HTTP_201_CREATED, dependencies=[Depends(require_admin)])
async def crear_sala(body: SalaIn):
    sala = Sala(**body.model_dump())
    await sala.insert()
    return SalaOut(id=str(sala.id), **sala.model_dump(exclude={"id"}))


@router.patch("/{sala_id}", response_model=SalaOut, dependencies=[Depends(require_admin)])
async def actualizar_sala(sala_id: str, body: SalaIn):
    sala = await Sala.get(sala_id)
    if not sala:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sala no encontrada")
    for field, value in body.model_dump().items():
        setattr(sala, field, value)
    await sala.save()
    return SalaOut(id=str(sala.id), **sala.model_dump(exclude={"id"}))
