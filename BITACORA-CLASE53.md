# Bitácora Clase 53

## Datos

Nombre: Sebastian Cardona Cano
Fecha: 2026-07-04
Clase: 53
Rama GitHub: clase-53-revision-cambio-estado

## Comunicaciones

¿Qué tarjeta se trabajó en ClickUp?
HU-10 - Cambiar estado de petición.

¿Qué significa que una petición requiera ajuste?
Significa que el borrador actual no cumple con los requisitos mínimos (claridad, destinatario, estructura jurídica) para ser radicado con éxito. Es una señal de que el documento necesita una intervención humana para mejorar su calidad y evitar que la entidad lo rechace por falta de información o errores de forma.

¿Cómo debe escribirse una observación clara?
Siguiendo la fórmula: Qué falta + por qué importa + qué debe ajustarse. Siempre con un tono constructivo y orientador, evitando el ataque o la descalificación, con el fin de que el ciudadano o usuario pueda mejorar su solicitud fácilmente.

## Jurídico

¿Qué debe revisar el revisor antes de cambiar un estado?
Debe validar el checklist técnico-jurídico: entidad destinataria clara, asunto concreto, hechos escritos con respeto (sin acusaciones sin soporte), identificación de anexos y que la solicitud sea específica. Se debe asegurar que no haya datos sensibles innecesarios.

¿Cuándo una petición no debe avanzar?
Cuando presenta deficiencias graves en la redacción, falta de claridad en el objeto de la petición, o cuando el documento es solo un boceto inicial que no ha sido revisado, exponiendo al ciudadano a una respuesta negativa o "no entendida" por parte de la entidad.

¿Qué diferencia hay entre derecho de petición y querella policiva como orientación?
El derecho de petición es una herramienta general para solicitar información, copias o explicaciones a autoridades. La orientación sobre querella policiva se refiere a conflictos de convivencia o comportamientos contrarios a la ley que competen a la autoridad de policía; en nuestra plataforma, lo manejamos como orientación y no como una radicación automática o acusación directa.

## Tecnología

¿Qué archivos se modificaron?
rc/services/peticiones.service.js, src/routes/dashboard.routes.js, public/dashboard.html, y public/js/dashboard.js. (Además se creó docs/checklist-revision-revisor.md).

¿Qué ruta PATCH se creó?
PATCH /api/dashboard/peticiones/:id/estado

¿Qué estado cambiaste en la prueba?
Ejemplo: Cambié el estado de la petición 1 a requiere_ajuste.

¿Qué observación registraste?
Debe precisar la solicitud concreta y evitar afirmaciones sin soporte

¿La ruta rechazó acceso sin token?
Sí, al realizar la prueba con curl sin el header de autorización, el servidor respondió correctamente con el mensaje de acceso no autorizado.

## Debate en clase

Respuesta personal a la pregunta debatida: Considero que la tecnología debe ser un facilitador, pero el ojo humano es quien da la garantía jurídica final; por eso el rol del revisor es proteger el derecho del ciudadano a ser bien escuchado

## Evidencia

Commit realizado: Clase 53 agrega cambio de estado y observaciones

Estado final de la tarjeta ClickUp: Terminado

Observaciones: La implementación fue exitosa. El middleware de autenticación protegió la ruta correctamente y el textarea del dashboard permite una comunicación fluida entre el revisor y el usuario.