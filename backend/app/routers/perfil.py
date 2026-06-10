from fastapi import APIRouter, Depends
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext

from app.models.usuario import Usuario
from app.middlewares.auth import get_session_user

router = APIRouter(prefix="/perfil", tags=["perfil"])
pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")


class PerfilUpdate(BaseModel):
    correo: EmailStr = None
    notif_email: bool = None
    notif_recordatorio: bool = None
    password_nueva: str = None


class PerfilOut(BaseModel):
    matricula: str
    nombre: str
    correo: str
    campus: str
    rol: str
    notif_email: bool
    notif_recordatorio: bool


@router.get("/", response_model=PerfilOut)
async def ver_perfil(usuario: Usuario = Depends(get_session_user)):
    return PerfilOut(
        matricula=usuario.matricula,
        nombre=usuario.nombre,
        correo=usuario.correo,
        campus=usuario.campus,
        rol=usuario.rol,
        notif_email=usuario.notif_email,
        notif_recordatorio=usuario.notif_recordatorio,
    )


@router.patch("/", response_model=PerfilOut)
async def actualizar_perfil(body: PerfilUpdate, usuario: Usuario = Depends(get_session_user)):
    if body.correo is not None:
        usuario.correo = body.correo
    if body.notif_email is not None:
        usuario.notif_email = body.notif_email
    if body.notif_recordatorio is not None:
        usuario.notif_recordatorio = body.notif_recordatorio
    if body.password_nueva:
        usuario.password_hash = pwd_ctx.hash(body.password_nueva)
    await usuario.save()
    return PerfilOut(
        matricula=usuario.matricula,
        nombre=usuario.nombre,
        correo=usuario.correo,
        campus=usuario.campus,
        rol=usuario.rol,
        notif_email=usuario.notif_email,
        notif_recordatorio=usuario.notif_recordatorio,
    )
