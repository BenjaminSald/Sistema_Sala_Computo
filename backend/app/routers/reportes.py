from datetime import datetime, timedelta
from collections import defaultdict
from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.models.solicitud import Solicitud, EstadoSolicitud
from app.middlewares.auth import require_admin

router = APIRouter(prefix="/reportes", tags=["reportes"])

DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]


class OcupacionDia(BaseModel):
    dia: str
    total: int
    aprobadas: int
    porcentaje: float


class ReporteSala(BaseModel):
    sala_id: str
    semana_inicio: datetime
    ocupacion_por_dia: list[OcupacionDia]


@router.get("/ocupacion/{sala_id}", response_model=ReporteSala, dependencies=[Depends(require_admin)])
async def reporte_ocupacion(sala_id: str, semana_inicio: datetime = None):
    from beanie import PydanticObjectId
    if not semana_inicio:
        hoy = datetime.utcnow()
        semana_inicio = hoy - timedelta(days=hoy.weekday())

    semana_fin = semana_inicio + timedelta(days=7)
    solicitudes = await Solicitud.find(
        Solicitud.sala_id == PydanticObjectId(sala_id),
        Solicitud.inicio >= semana_inicio,
        Solicitud.inicio < semana_fin,
    ).to_list()

    conteo: dict[int, dict] = defaultdict(lambda: {"total": 0, "aprobadas": 0})
    for s in solicitudes:
        dia = s.inicio.weekday()
        conteo[dia]["total"] += 1
        if s.estado == EstadoSolicitud.aprobada:
            conteo[dia]["aprobadas"] += 1

    ocupacion = []
    for i in range(7):
        total = conteo[i]["total"]
        aprobadas = conteo[i]["aprobadas"]
        ocupacion.append(OcupacionDia(
            dia=DIAS[i],
            total=total,
            aprobadas=aprobadas,
            porcentaje=round((aprobadas / total * 100) if total else 0.0, 1),
        ))

    return ReporteSala(sala_id=sala_id, semana_inicio=semana_inicio, ocupacion_por_dia=ocupacion)
