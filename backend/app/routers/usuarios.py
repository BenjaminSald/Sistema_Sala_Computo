from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext

from app.models.usuario import Usuario, Rol
from app.middlewares.auth import require_admin

router = APIRouter(prefix="/usuarios", tags=["usuarios"])
pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")


class UsuarioIn(BaseModel):
    matricula: str
    nombre: str
    correo: EmailStr
    password: str
    rol: Rol
    campus: str = "Tehuantepec"


class UsuarioOut(BaseModel):
    id: str
    matricula: str
    nombre: str
    correo: str
    rol: Rol
    campus: str
    activo: bool


@router.post("/", response_model=UsuarioOut, status_code=status.HTTP_201_CREATED, dependencies=[Depends(require_admin)])
async def crear_usuario(body: UsuarioIn):
    existente = await Usuario.find_one(Usuario.matricula == body.matricula)
    if existente:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Matrícula ya registrada")
    usuario = Usuario(
        matricula=body.matricula,
        nombre=body.nombre,
        correo=body.correo,
        password_hash=pwd_ctx.hash(body.password),
        rol=body.rol,
        campus=body.campus,
    )
    await usuario.insert()
    return UsuarioOut(id=str(usuario.id), **usuario.model_dump(exclude={"id", "password_hash"}))


@router.get("/", response_model=list[UsuarioOut], dependencies=[Depends(require_admin)])
async def listar_usuarios():
    usuarios = await Usuario.find_all().to_list()
    return [UsuarioOut(id=str(u.id), **u.model_dump(exclude={"id", "password_hash"})) for u in usuarios]


@router.patch("/{usuario_id}/activar", dependencies=[Depends(require_admin)])
async def toggle_activo(usuario_id: str):
    usuario = await Usuario.get(usuario_id)
    if not usuario:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    usuario.activo = not usuario.activo
    await usuario.save()
    return {"activo": usuario.activo}
