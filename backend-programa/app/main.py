
from app.connection_db import db_name
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import ia_routes  # o tus rutas reales

app = FastAPI(title="Asistente Virtual - Superior Tecnologico")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ajusta para producción
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ia_routes.router, prefix="/api/v1")


@app.get("/")
def root():
    try:
        db_name.command("ping")
        return {
            "Autor" : "API - Superior Tecnologica",
            "Mensaje": "Conexion a MongoDB exitosa" 
                }
    except Exception as e:
        return {"Error:" f"No se pudo conectar, Tipo del error:{e}"}

app.include_router(ia_routes.router, prefix="/api/v1")