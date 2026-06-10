from datetime import datetime
from enum import Enum
from beanie import Document, PydanticObjectId


class TipoNotificacion(str, Enum):
    aprobada = "aprobada"
    rechazada = "rechazada"
    cancelada = "cancelada"
    recordatorio = "recordatorio"


class Notificacion(Document):
    usuario_id: PydanticObjectId
    solicitud_id: PydanticObjectId
    tipo: TipoNotificacion
    mensaje: str
    leida: bool = False
    creada_en: datetime = datetime.utcnow()

    class Settings:
        name = "notificaciones"
        indexes = ["usuario_id", "leida"]
