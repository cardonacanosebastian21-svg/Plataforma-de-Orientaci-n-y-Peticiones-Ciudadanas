# Bitácora Clase 52

## Datos

Nombre: Sebastian Cardona Cano
Fecha: 4 de julio del 2026
Clase: 52
Rama GitHub: clase-52-dashboard-seguimiento

## Comunicaciones

¿Qué tarjeta se trabajó en ClickUp?
HU-09 - Crear dashboard de seguimiento

¿Cuál es la diferencia entre ClickUp y el dashboard?
ClickUp: Mide el avance del proyecto y las tareas del equipo de desarrollo.Dashboard: Mide el avance y el estado de las solicitudes ciudadanas dentro de la plataforma.


¿Qué evidencia demuestra que el dashboard funciona?
Al iniciar sesión con un usuario de práctica, la pantalla carga correctamente los datos simulados en una tabla y resalta los estados de cada solicitud.

## Jurídico

¿Qué estados puede tener una petición?
borrador_generadopendiente_revisionrequiere_ajusterevisadolisto_para_envioenviadocerrado

¿Por qué un borrador no debe tratarse como documento final?
Porque es un texto inicial que puede tener errores o información incompleta. Si se usa antes de tiempo, puede perjudicar el trámite legal del ciudadano.

¿Qué información no debe mostrarse en el dashboard?
No se deben mostrar datos reales de ciudadanos, información confidencial, claves de API, tokens de seguridad ni contraseñas.

## Tecnología

¿Qué archivos se crearon?
public/dashboard.htmlpublic/js/dashboard.jssrc/routes/dashboard.routes.jssrc/services/peticiones.service.jsREADME-clase52.mdBITACORA-CLASE52.md

¿Qué ruta protegida se creó?
La ruta de la API: GET /api/dashboard/peticiones.

¿Qué datos se muestran en modo mock?
Un listado de 3 solicitudes simuladas que incluyen: ID, fecha, entidad, asunto, tipo de petición, estado, link de Google Docs (o null) y observaciones de práctica.

¿Qué prueba se hizo con login?
Se ingresó con un usuario válido, el navegador guardó el token de práctica y la tabla mostró las solicitudes de forma correcta.

¿Qué prueba se hizo sin login?
Se intentó entrar a la ruta de las peticiones sin el token de práctica, y el servidor bloqueó el acceso de forma segura dando un error de no autorizado.

## Debate en clase

Respuesta personal a la pregunta debatida: El dashboard no es solo una herramienta visual, es un filtro de control de calidad jurídica. Permitir que los revisores y administradores vean el estado real de cada documento en un solo lugar evita confusiones y asegura que ninguna petición sea enviada a las entidades públicas sin haber sido revisada y aprobada rigurosamente antes.

## Evidencia

Commit realizado: Clase 52 agrega dashboard basico de seguimiento

Estado final de la tarjeta ClickUp: En desarrollo

Observaciones: La lógica funciona muy bien. Cuando la solicitud no tiene un enlace a Google Docs, el sistema muestra correctamente el texto informativo diciendo que el documento no ha sido generado.