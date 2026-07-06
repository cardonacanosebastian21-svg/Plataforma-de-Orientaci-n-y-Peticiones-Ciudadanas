require("dotenv").config();

const express = require("express");
const path = require("path");
const peticionesRoutes = require("./src/routes/peticiones.routes");
const authRoutes = require("./src/routes/auth.routes");
const dashboardRoutes = require("./src/routes/dashboard.routes");

const app = express();

const PORT = process.env.PORT || 3006;
const APP_NAME =
  process.env.APP_NAME || "Plataforma de Orientación y Peticiones Ciudadanas";
const APP_ENV = process.env.APP_ENV || "development";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/peticiones", peticionesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.send(`
    <h1>${APP_NAME}</h1>
    <p>Proyecto final - Módulo 5</p>
    <p>Estado: aplicación base activa</p>
    <ul>
      <li><a href="/estado">Ver estado</a></li>
      <li><a href="/peticion.html">Formulario de petición - Próxima clase</a></li>
    </ul>
  `);
});

app.get("/estado", (req, res) => {
  const n8nConfigurado = Boolean(process.env.N8N_WEBHOOK_PETICION);

  res.json({
    estado: "activo",
    app: APP_NAME,
    entorno: APP_ENV,
    modulo: 5,
    semana: 10,
    clase: 50,
    mensaje: "Base del proyecto creada correctamente",
    integraciones: {
      n8n: n8nConfigurado ? "configurado" : "mock (sin N8N_WEBHOOK_PETICION)",
      deepseek: process.env.AI_PROVIDER || "mock",
      googleDocs: process.env.GOOGLE_DOCS_ENABLED === "true" ? "habilitado" : "documentado",
      telegram: process.env.TELEGRAM_BOT_TOKEN ? "configurado" : "pendiente"
    },
    rutas: {
      formulario: "/peticion.html",
      generarPeticion: "POST /api/peticiones/generar",
      estado: "/estado"
    }
  });
});



app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    mensaje: "La ruta solicitada aún no existe o no ha sido creada."
  });
});


app.listen(PORT, () => {
  console.log("Servidor iniciado correctamente");
  console.log(`Aplicación: ${APP_NAME}`);
  console.log(`Entorno: ${APP_ENV}`);
  console.log(`Puerto: ${PORT}`);
});
