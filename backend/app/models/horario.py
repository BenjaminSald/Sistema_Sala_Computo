from datetime import datetime
from enum import Enum
from typing import Optional
from beanie import Document, PydanticObjectId


class EstadoHorario(str, Enum):
    activo = "activo"
    pendiente = "pendiente"
    libre = "libre"


class Horario(Document):
    sala_id: PydanticObjectId
    materia: str
    docente_responsable: str
    grupo: str
    inicio: datetime
    fin: datetime
    estado: EstadoHorario = EstadoHorario.activo
    creado_por: Optional[PydanticObjectId] = None

    class Settings:
        name = "horarios"
        indexes = ["sala_id", "inicio", "fin"]
