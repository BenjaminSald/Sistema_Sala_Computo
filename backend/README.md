# Salas de Cómputo — Backend API

FastAPI + MongoDB (Beanie/Motor) · Autenticación por sesiones con cookies

## Requisitos

- Python 3.11+
- MongoDB corriendo localmente o URI remota

## Instalación

```bash
cd salas-computo-api
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # edita .env con tus valores
```

## Ejecutar

```bash
uvicorn app.main:app --reload
```

La documentación interactiva queda en: http://localhost:8000/docs

---

## Variables de entorno (.env)

| Variable | Descripción |
|---|---|
| `MONGODB_URI` | URI de conexión a MongoDB |
| `DB_NAME` | Nombre de la base de datos |
| `SECRET_KEY` | Clave para firmar las cookies de sesión |
| `SESSION_MAX_AGE` | Duración de sesión en segundos (default 86400) |
| `CORS_ORIGINS` | Orígenes permitidos separados por coma |

---

## Endpoints

### Auth
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| POST | `/auth/login` | público | Iniciar sesión |
| POST | `/auth/logout` | cualquiera | Cerrar sesión |
| GET | `/auth/me` | cualquiera | Usuario actual |

### Usuarios
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| POST | `/usuarios/` | admin | Crear usuario |
| GET | `/usuarios/` | admin | Listar usuarios |
| PATCH | `/usuarios/{id}/activar` | admin | Activar/desactivar |

### Salas
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| GET | `/salas/` | cualquiera | Listar salas activas |
| POST | `/salas/` | admin | Crear sala |
| PATCH | `/salas/{id}` | admin | Actualizar sala |

### Equipos
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| GET | `/equipos/sala/{sala_id}` | cualquiera | Equipos de una sala |
| POST | `/equipos/` | admin | Registrar equipo |
| PATCH | `/equipos/{id}/estado` | admin | Cambiar estado |

### Horarios
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| GET | `/horarios/sala/{sala_id}` | cualquiera | Horarios (filtra por `inicio` y `fin`) |
| POST | `/horarios/` | admin | Registrar horario (valida conflictos) |
| DELETE | `/horarios/{id}` | admin | Eliminar horario |

### Solicitudes
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| POST | `/solicitudes/` | docente / alumno | Crear solicitud |
| GET | `/solicitudes/mis` | docente / alumno | Mis solicitudes |
| GET | `/solicitudes/` | admin | Todas las solicitudes |
| PATCH | `/solicitudes/{id}/decision` | admin | Aprobar o rechazar |
| PATCH | `/solicitudes/{id}/cancelar` | cualquiera | Cancelar (propia o admin) |

### Notificaciones
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| GET | `/notificaciones/` | docente / alumno | Mis notificaciones |
| PATCH | `/notificaciones/{id}/leer` | docente / alumno | Marcar como leída |

### Reportes
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| GET | `/reportes/ocupacion/{sala_id}` | admin | Ocupación semanal por sala |

### Perfil
| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| GET | `/perfil/` | cualquiera | Ver perfil |
| PATCH | `/perfil/` | cualquiera | Actualizar correo, notificaciones, contraseña |

---

## Estructura del proyecto

```
salas-computo-api/
├── app/
│   ├── config/
│   │   ├── database.py        inicialización Beanie
│   │   └── settings.py        variables de entorno
│   ├── models/
│   │   ├── usuario.py
│   │   ├── sala.py
│   │   ├── equipo.py
│   │   ├── horario.py
│   │   ├── solicitud.py
│   │   └── notificacion.py
│   ├── middlewares/
│   │   └── auth.py            get_session_user, require_roles
│   ├── routers/
│   │   ├── auth.py
│   │   ├── usuarios.py
│   │   ├── salas.py
│   │   ├── equipos.py
│   │   ├── horarios.py
│   │   ├── solicitudes.py
│   │   ├── notificaciones.py
│   │   ├── reportes.py
│   │   └── perfil.py
│   └── main.py
├── requirements.txt
└── .env.example
```

## Notas para el equipo de frontend (Angular)

- Todas las peticiones deben ir con `withCredentials: true` para que la cookie de sesión se envíe.
- El login devuelve el objeto de usuario; la sesión se mantiene en cookie firmada del lado del servidor.
- CORS está configurado para `http://localhost:4200` por default; cambia `CORS_ORIGINS` en `.env` para producción.
- Los IDs de MongoDB son strings (ObjectId serializado).
- Los timestamps están en UTC; el frontend debe convertir a hora local.
