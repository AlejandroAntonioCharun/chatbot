from pymongo import MongoClient
from app.config import configuraciones_entorno as configuraciones
from pymongo.server_api import ServerApi

#Importamos la conexion a mongo
cliente = MongoClient(configuraciones.MONGO_URL_CONNECTION, server_api=ServerApi(
        version='1', strict=True, deprecation_errors=True))
    #Extramos el nombre de la base de datos
db_name = cliente[configuraciones.MONGO_DB_NAME] 

    #---------PRUEBA DE CONECTIVIDAD

try:
    # Connect the client to the server (optional starting in v4.7)
    cliente._connect()
    # Send a ping to confirm a successful connection
    cliente.admin.command({'ping': 1})
    print("Ping realizado. Conexion exito con mongoDB!")
except Exception as e:
    print(" Error de conexión inicial:", e)


