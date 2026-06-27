# Bitácora Clase 47

## Datos

Nombre: Sebastian Cardona Cano
Fecha: 27 de junio del 2026
Clase: 47
Rama GitHub: clase-47-derecho-peticion-plantilla

## Comunicaciones

¿Qué tarjeta se trabajó en ClickUp?
HU-02 - Crear plantilla jurídica de derecho de petición

¿Qué historia de usuario representa?
Por hacer → En desarrollo
Esta tarjeta existe porque el proyecto necesita una base jurídica antes de automatizar. No podemos pedirle a la tecnología que genere documentos si antes no definimos estructura, límites y criterios de revisió

¿Qué criterios de aceptación se revisaron?
La plantilla debe contener como mínimo:

Ciudad y fecha.
Entidad destinataria.
Asunto.
Identificación del solicitante.
Hechos o contexto.
Solicitud concreta.
Medio para recibir respuesta.
Anexos, si existen.
Firma o cierre.
Advertencia de revisión cuando sea borrador.
El sistema podrá orientar solicitudes de información, solicitudes de copias, solicitudes de estado de trámite, acceso a información pública y rutas institucionales iniciales.

¿Cómo se convierte una inconformidad en una solicitud respetuosa?


## Jurídico

¿Qué es el derecho de petición?
Es un derecho fundamental que permite a cualquier persona hacer solicitudes respetuosas a las autoridades o empresas. Sirve para pedir copias de documentos, reclamar servicios, o exigir que se resuelva un problema en un tiempo límite establecido por la ley.

¿Qué relación tiene con acceso a información pública?
El derecho de petición es el "puente" o la herramienta legal que se usa para exigir el acceso a la información pública. Gracias a este derecho, los ciudadanos pueden obligar a las entidades del Estado a entregar datos, contratos o documentos que no sean secretos

¿Qué límites tiene la plataforma?
No ofrece asesoría legal real.
No radica ni envía las solicitudes de forma automática ante las entidades.No garantiza que la respuesta de la entidad sea positiva.
No valida si los hechos ingresados por el usuario son verdaderos.

¿Qué advertencia debe mostrar el sistema?
El sistema debe mostrar una alerta clara que diga: "Esta plataforma es una herramienta de apoyo educativo y de redacción. No reemplaza la asesoría de un abogado. El uso de la información es responsabilidad exclusiva del usuario."

## Tecnología

¿Qué archivos se crearon?
form_peticion.html (o .vue / .jsx según tu tecnología)doc_generator.py (o el servicio encargado de estructurar el texto)test_peticion.js (para las pruebas automáticas)

¿Qué formulario se inició?
Se inició el Formulario de Captura para Derecho de Petición. Este formulario solicita los datos del remitente, la entidad destinataria, los hechos del caso y las peticiones concretas.

¿Cómo se prepara el proyecto para Google Docs o Word?
El proyecto se prepara mediante la instalación de librerías de exportación (como docx para JavaScript o python-docx para Python). Estas librerías permiten transformar los datos del formulario en un archivo descargable con formato .docx compatible con Word y Google Docs.

¿Qué ruta se probó?
Se probó la ruta de creación de documentos: /api/v1/peticion/generar

## Evidencia

Commit realizado: git commit -m "Clase 47 agrega plantilla juridica de derecho de peticion"

Estado final de la tarjeta ClickUp: en desarrollo

Observaciones: El formulario valida correctamente que los campos obligatorios (como el destinatario y la petición) no estén vacíos antes de generar el borrador