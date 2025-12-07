# Inicializar entorno backend

fastapi_mongo_backend/
│
├── app/
│   ├── main.py                 # Punto de entrada principal (inicia la app FastAPI)
│   ├── config.py               # Carga variables de entorno (.env)
│   ├── database.py             # Conexión con MongoDB
│   ├── models/                 # Modelos de datos (estructura de los objetos)
│   │   └── user_model.py
│   ├── routes/                 # Rutas (endpoints de la API)
│   │   └── user_routes.py
│   ├── schemas/                # Transformaciones o formatos de salida
│   │   └── user_schema.py
│   └── services/               # Lógica de negocio (operaciones CRUD)
│       └── user_service.py
│
├── requirements.txt            # Dependencias del proyecto
└── .env                        # Variables de entorno (conexión a DB, secretos, etc.)



Creamos el entorno virtual y lo activamos
```bash
python -m venv venv & venv\Scripts\activate
```
Instalamos depedencias

```bash
pip install fastapi uvicorn pymongo python-dotenv pydantic[email]
python.exe -m pip install --upgrade pip
pip freeze > requirements.txt
mkdir app app/models app/routes app/schemas app/services

deactivate
```
pero en requirements.txt se encuentran para poder instalar


