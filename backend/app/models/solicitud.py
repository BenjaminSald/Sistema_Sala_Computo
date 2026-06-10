from datetime import datetime
from enum import Enum
from typing import Optional
from beanie import Document, PydanticObjectId


class TipoSolicitud(str, Enum):
    sala_completa = "sala_completa"
    presencia_individual = "presencia_individual"


class EstadoSolicitud(str, Enum):
    pendiente = "pendiente"
    aprobada = "aprobada"
    rechazada = "rechazada"
    cancelada = "cancelada"


class Solicitud(Document):
    usuario_id: PydanticObjectId
    sala_id: PydanticObjectId
    tipo: TipoSolicitud
    materia: str
    docente_responsable: str
    grupo: str
    inicio: datetime
    fin: datetime
    equipo_numero: Optional[int] = None
    estado: EstadoSolicitud = EstadoSolicitud.pendiente
    motivo_rechazo: Optional[str] = None
    creada_en: datetime = datetime.utcnow()

    class Settings:
        name = "solicitudes"
        indexes = ["usuario_id", "sala_id", "estado", "inicio"]
