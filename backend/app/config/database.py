from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie

from app.config.settings import settings
from app.models.usuario import Usuario
from app.models.sala import Sala
from app.models.equipo import Equipo
from app.models.horario import Horario
from app.models.solicitud import Solicitud
from app.models.notificacion import Notificacion


async def init_db():
    client = AsyncIOMotorClient(settings.mongodb_uri)
    await init_beanie(
        database=client[settings.db_name],
        document_models=[Usuario, Sala, Equipo, Horario, Solicitud, Notificacion],
    )
