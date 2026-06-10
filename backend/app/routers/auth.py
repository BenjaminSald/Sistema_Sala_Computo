from fastapi import APIRouter, Request, HTTPException, status, Depends
from pydantic import BaseModel
from passlib.context import CryptContext
from passlib.exc import PasslibSecurityError

from app.models.usuario import Usuario, Rol
from app.middlewares.auth import get_session_user, SESSION_KEY

router = APIRouter(prefix="/auth", tags=["auth"])
pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")


class LoginIn(BaseModel):
    matricula: str
    password: str
    rol: Rol


class UsuarioOut(BaseModel):
    id: str
    matricula: str
    nombre: str
    correo: str
    rol: Rol
    campus: str


@router.post("/login", response_model=UsuarioOut)
async def login(body: LoginIn, request: Request):
    usuario = await Usuario.find_one(Usuario.matricula == body.matricula)
    if not usuario:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciales incorrectas")

    try:
        valid_password = pwd_ctx.verify(body.password, usuario.password_hash)
    except (ValueError, PasslibSecurityError):
        valid_password = False

    if not valid_password:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciales incorrectas")
    if usuario.rol != body.rol:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Rol incorrecto para este acceso")
    if not usuario.activo:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cuenta desactivada")
    request.session[SESSION_KEY] = str(usuario.id)
    return UsuarioOut(
        id=str(usuario.id),
        matricula=usuario.matricula,
        nombre=usuario.nombre,
        correo=usuario.correo,
        rol=usuario.rol,
        campus=usuario.campus,
    )


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
async def logout(request: Request):
    request.session.clear()


@router.get("/me", response_model=UsuarioOut)
async def me(usuario: Usuario = Depends(get_session_user)):
    return UsuarioOut(
        id=str(usuario.id),
        matricula=usuario.matricula,
        nombre=usuario.nombre,
        correo=usuario.correo,
        rol=usuario.rol,
        campus=usuario.campus,
    )
