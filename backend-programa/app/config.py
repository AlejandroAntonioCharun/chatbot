from pydantic_settings import BaseSettings

class configuraciones(BaseSettings):
    MONGO_URL_CONNECTION: str
    MONGO_DB_NAME: str
    GOOGLE_API_KEY: str

    class Config:
        env_file = ".env"

# creamos el objeto configuraciones dentro de la variable -> configuraciones_entorno
configuraciones_entorno = configuraciones() 