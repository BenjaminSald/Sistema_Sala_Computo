from enum import Enum
from beanie import Document, PydanticObjectId


class EstadoEquipo(str, Enum):
    operativo = "operativo"
    mantenimiento = "mantenimiento"
    fuera_de_servicio = "fuera_de_servicio"


class Equipo(Document):
    numero: int
    sala_id: PydanticObjectId
    sistema_operativo: str = "Windows"
    estado: EstadoEquipo = EstadoEquipo.operativo

    class Settings:
        name = "equipos"
        indexes = ["sala_id"]
