from app.services.agente_services import agente_service

agente_service.entrenar([
"Las fechas clave para las actividades de matrícula son las siguientes:",
"La reincorporación se llevará a cabo entre el 27 de junio y el 18 de agosto.",
"Durante este período, los estudiantes podrán realizar los trámites para el proceso de matrícula, que estarán disponibles desde el 30 de julio hasta el 24 de agosto.",
"En cuanto a la matrícula regular, esta se realizará entre el 4 y el 14 de agosto.",
"Si no pudieras matricularte dentro de este período, aún existe la opción de la matrícula extemporánea, que estará disponible solo del 15 al 16 de agosto, pero es importante recordar que este proceso tiene un costo adicional.",
"Si necesitas hacer alguna rectificación de matrícula, podrás hacerlo entre el 15 y el 24 de agosto.",
"El inicio de clases para los estudiantes del Bloque A comenzará el 18 de agosto, mientras que el Bloque B iniciará el 13 de octubre.",
"¿Cómo se genera tu turno de matrícula?",
"Tu turno de matrícula se genera tomando en cuenta el promedio ponderado alcanzado en el periodo anterior y los créditos aprobados.",
"Este turno indica el día y la hora en la que se habilitará el acceso para que puedas matricularte, siempre y cuando hayas realizado previamente el pago correspondiente.",
"El primer turno se programa a partir de las 08:00 hrs y el último se extiende hasta las 18:00 hrs.",
"Importante:",
"Si te matriculas en el período de rezagados (matrícula extemporánea), ten en cuenta que deberás abonar un costo adicional.",
"Además, en este período habrá menos opciones disponibles en cuanto a asignaturas y horarios.",
"Si aún tienes documentos de admisión pendientes de entrega, no olvides completar el formulario correspondiente según tu sede de inscripción:",
"- Formulario de Huancayo: Formulario Huancayo,",
"- Formulario de Arequipa: Formulario Arequipa,",
"- Formulario de Cusco: Formulario Cusco,",
"- Formulario de Lima: Formulario Lima,",
"- Formulario Reingresante: Formulario Reingresante,",
"Estas actividades corresponden al calendario del 15 de julio de 2025.",
])

print(agente_service.generar_respuesta("¿Cuándo empieza la matrícula universitaria?"))
