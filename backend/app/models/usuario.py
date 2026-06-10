from enum import Enum
from typing import Optional
from beanie import Document
from pydantic import EmailStr


class Rol(str, Enum):
    admin = "admin"
    docente = "docente"
    alumno = "alumno"


class Usuario(Document):
    matricula: str
    nombre: str
    correo: EmailStr
    password_hash: str
    rol: Rol
    campus: str = "Tehuantepec"
    notif_email: bool = True
    notif_recordatorio: bool = True
    activo: bool = True

    class Settings:
        name = "usuarios"
        indexes = ["matricula", "correo"]
