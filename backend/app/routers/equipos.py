from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel

from app.models.equipo import Equipo, EstadoEquipo
from app.middlewares.auth import require_admin, require_any

router = APIRouter(prefix="/equipos", tags=["equipos"])


class EquipoIn(BaseModel):
    numero: int
    sala_id: str
    sistema_operativo: str = "Windows"
    estado: EstadoEquipo = EstadoEquipo.operativo


class EquipoOut(BaseModel):
    id: str
    numero: int
    sala_id: str
    sistema_operativo: str
    estado: EstadoEquipo


@router.get("/sala/{sala_id}", response_model=list[EquipoOut], dependencies=[Depends(require_any)])
async def listar_por_sala(sala_id: str):
    equipos = await Equipo.find(Equipo.sala_id == sala_id).to_list()
    return [EquipoOut(id=str(e.id), sala_id=str(e.sala_id), **e.model_dump(exclude={"id", "sala_id"})) for e in equipos]


@router.post("/", response_model=EquipoOut, status_code=status.HTTP_201_CREATED, dependencies=[Depends(require_admin)])
async def crear_equipo(body: EquipoIn):
    from beanie import PydanticObjectId
    equipo = Equipo(
        numero=body.numero,
        sala_id=PydanticObjectId(body.sala_id),
        sistema_operativo=body.sistema_operativo,
        estado=body.estado,
    )
    await equipo.insert()
    return EquipoOut(id=str(equipo.id), sala_id=str(equipo.sala_id), **equipo.model_dump(exclude={"id", "sala_id"}))


@router.patch("/{equipo_id}/estado", dependencies=[Depends(require_admin)])
async def actualizar_estado(equipo_id: str, estado: EstadoEquipo):
    equipo = await Equipo.get(equipo_id)
    if not equipo:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Equipo no encontrado")
    equipo.estado = estado
    await equipo.save()
    return {"estado": equipo.estado}
