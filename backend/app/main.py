from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware

from app.config.settings import settings
from app.config.database import init_db
from app.routers import auth, usuarios, salas, equipos, horarios, solicitudes, notificaciones, reportes, perfil


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(title="Salas de Cómputo API", version="1.0.0", lifespan=lifespan)

app.add_middleware(SessionMiddleware, secret_key=settings.secret_key, max_age=settings.session_max_age, https_only=False)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(usuarios.router)
app.include_router(salas.router)
app.include_router(equipos.router)
app.include_router(horarios.router)
app.include_router(solicitudes.router)
app.include_router(notificaciones.router)
app.include_router(reportes.router)
app.include_router(perfil.router)
