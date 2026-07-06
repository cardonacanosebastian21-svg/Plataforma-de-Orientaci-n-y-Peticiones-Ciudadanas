# Bitácora Clase 46

## Datos

Nombre: Sebastian Cardona Cano
Fecha: 25 de junio del 2026
Clase: 46
Rama GitHub: clase-46-scrumban-clickup-arquitectura

## Comunicaciones

¿Qué es Scrumban?
una combinación sencilla entre Scrum y Kanban.

¿Qué es backlog?
es una lista ordenada y priorizada de todas las tareas, funciones, requisitos, errores y mejoras que se deben realizar en un proyecto de software

¿Qué es una historia de usuario?
es una explicación sencilla, informal y escrita en lenguaje natural de una función de software, redactada desde la perspectiva del usuario final

¿Qué tarjeta se movió en ClickUp?
Tarjeta HU-01 movida.

## Jurídico

¿Cuál es el alcance legal del sistema?
El sistema funciona únicamente como una herramienta de apoyo y consulta automatizada. No genera documentos con validez legal vinculante ni emite dictámenes oficiales.

¿Qué datos no se deben usar en clase?
No se deben usar datos personales reales, información protegida por secreto profesional, ni documentos confidenciales de casos reales. Solo se debe utilizar información ficticia o pública para proteger la privacidad.

¿Por qué el sistema no reemplaza revisión jurídica?
El sistema no tiene capacidad de razonamiento humano ni criterio legal abstracto. Un software puede pasar por alto leyes locales actualizadas, interpretaciones judiciales complejas o detalles específicos que solo un abogado humano puede evaluar correctamente.

## Tecnología

¿Qué carpetas se crearon?
/src (código fuente)/config (configuraciones)/tests (pruebas del sistema)

¿Qué archivo protege secretos?
El archivo .env (junto con su inclusión en .gitignore) es el encargado de proteger las credenciales, llaves de API y secretos del sistema para que no se suban al servidor público.

¿Qué ruta se probó?
Se probó la ruta de diagnóstico del sistema: /api/v1/status (o la ruta correspondiente a la verificación de disponibilidad).

¿Qué respondió `/estado`?
{
  "estado": "activo",
  "app": "Plataforma de Orientación y Peticiones Ciudadanas",
  "entorno": "development",
  "modulo": 5,
  "semana": 10,
  "clase": 46,
  "mensaje": "Base del proyecto creada correctamente"
}

## Evidencia

Estado final de HU-01 en ClickUp: Completada

Commit realizado: feat(hu-01): estructura inicial, rutas base y proteccion de entorno

Observaciones: El entorno local quedó configurado correctamente. Se verificó el bloqueo de archivos sensibles y la API responde sin retrasos.