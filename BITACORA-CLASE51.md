# Bitácora Clase 51

## Datos

Nombre: Sebastian Cardona Cano
Fecha: 4 de julio del 2026
Clase: 51
Rama GitHub: clase-51-login-roles

## Comunicaciones

¿Qué tarjeta se trabajó en ClickUp?
HU-08 - Crear login simple

¿Qué significa iniciar una nueva iteración Scrumban?
construye sobre la evidencia de la primera.

¿Qué roles tendrá el sistema?
Ciudadano	Puede generar una solicitud y consultar su avance.
Revisor	Puede revisar borradores y hacer observaciones.
Admin	Puede ver el estado general del sistema y apoyar la gestión.

## Jurídico

¿Por qué es importante controlar el acceso?
para proteger los datos de los usuarios y que nadie vea información confidencial

¿Qué diferencia hay entre ruta pública y ruta protegida?
Ruta pública: Cualquier persona en internet puede entrar sin iniciar sesión.Ruta protegida: Bloqueada. Solo pueden entrar usuarios que ya iniciaron sesión y tienen permiso.

¿Qué límites tiene este login de práctica?
las contraseñas no están encriptadas o los usuarios están fijos en el código

## Tecnología

¿Qué archivos se crearon?
login.html, auth.js

¿Qué usuarios de práctica existen?
- ciudadano@example.com / 123456 / ciudadano
- revisor@example.com / 123456 / revisor
- admin@example.com / 123456 / admin

¿Qué ruta valida credenciales?
/api/login

¿Qué prueba se hizo con credenciales correctas?
"email": "admin@example.com",
    "password": "123456"

¿Qué prueba se hizo con credenciales incorrectas?
 "email": "admin@example.com",
    "password": "incorrecta"

## Debate en clase

Respuesta personal a la pregunta debatida: xxx

## Evidencia

Commit realizado: git commit -m "Clase 51 agrega login simple y roles de practica"

Estado final de la tarjeta ClickUp: completado

Observaciones: gracias