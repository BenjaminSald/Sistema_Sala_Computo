from beanie import Document


class Sala(Document):
    nombre: str
    edificio: str
    capacidad: int
    calendario_publico: bool = True
    activa: bool = True

    class Settings:
        name = "salas"
