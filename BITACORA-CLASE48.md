# Bitácora Clase 48

## Datos

Nombre: Sebastian Cardona Cano
Fecha: 27 de junio del 2026
Clase: 48
Rama GitHub: clase-48-formulario-peticion-node

## Comunicaciones

¿Qué tarjeta se trabajó en ClickUp?
Se trabajó en la tarjeta correspondiente a la creación e integración del Generador de Derecho de Petición (asociada a la rama clase-48-formulario-peticion-node)

¿Qué criterios de aceptación se cumplieron?
Se implementó un formulario web para capturar los datos de un derecho de petición, la funcionalidad de generar una vista previa de forma local, la opción de copiar dicho borrador al portapapeles y la infraestructura para enviar los datos al backend (modo mock/n8n).

¿Qué mensaje debe entender el usuario antes de generar el borrador?
El usuario debe entender (y marcar obligatoriamente) que el sistema genera un borrador de apoyo pedagógico que debe ser revisado minuciosamente antes de radicarse o presentarse ante cualquier autoridad.

## Jurídico

¿Qué datos mínimos pide el formulario?
Pide: Ciudad, Fecha, Entidad destinataria, Nombre del solicitante, Tipo y Número de documento, Correo electrónico para notificaciones, Tipo de petición, Asunto, Hechos o contexto, Solicitud concreta y la declaración de aceptación de revisión del borrador.

¿Qué datos no se deben usar en clase?
No se deben incluir documentos reales, datos sensibles, información privada ni acusaciones sin soporte legal.

¿Por qué el documento sigue siendo un borrador?
Porque es una herramienta estrictamente pedagógica y automatizada. Cada caso jurídico es único y requiere una verificación manual para asegurar que los hechos, las leyes invocadas y las peticiones sean formalmente correctas y verídicas antes de su radicación oficial.

## Tecnología

¿Qué archivos se crearon o modificaron?
Se trabajó principalmente en peticion.html (el archivo de la interfaz del generador) junto con los archivos de lógica de Node.js asociados al manejo de la petición en el backend.

¿Qué ruta POST se creó?
Se estructuró la lógica para una ruta POST encargada de recibir el formulario (comúnmente direccionada a un endpoint del servidor local o un webhook de automatización).

¿Qué significa modo mock?
Significa que el sistema simula una respuesta exitosa del servidor utilizando datos ficticios preconfigurados, permitiendo probar el flujo del frontend sin necesidad de tener una base de datos o un servicio externo real completamente operativo.

¿Qué variable se usará para conectar n8n?
e utiliza generalmente una variable de entorno para la URL del webhook (por ejemplo, N8N_WEBHOOK_URL o similar) para redirigir los datos del formulario hacia el flujo de automatización en n8n.

## Evidencia

¿Se generó vista previa local?
si

¿Se copió el borrador?
si

¿El backend respondió?
si

Commit realizado: git commit -m "Clase 48 agrega formulario funcional y ruta peticiones"

Estado final de la tarjeta ClickUp: finalizado