from fastapi import Request, HTTPException, status
from app.models.usuario import Usuario, Rol


SESSION_KEY = "usuario_id"


async def get_session_user(request: Request) -> Usuario:
    usuario_id = request.session.get(SESSION_KEY)
    if not usuario_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="No autenticado")
    usuario = await Usuario.get(usuario_id)
    if not usuario or not usuario.activo:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Sesión inválida")
    return usuario


def require_roles(*roles: Rol):
    async def dependency(request: Request) -> Usuario:
        usuario = await get_session_user(request)
        if usuario.rol not in roles:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Sin permiso")
        return usuario
    return dependency


require_admin = require_roles(Rol.admin)
require_docente_or_alumno = require_roles(Rol.docente, Rol.alumno)
require_any = require_roles(Rol.admin, Rol.docente, Rol.alumno)
