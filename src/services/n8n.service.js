function respuestaMock(motivo) {
  return {
    modo: "mock",
    mensaje: motivo || "n8n aún no está configurado. Se generó respuesta simulada.",
    linkDocumento: null,
    estado: "pendiente_configuracion_n8n"
  };
}

async function enviarPeticionAN8n(datos) {
  const webhookUrl = process.env.N8N_WEBHOOK_PETICION;
  const sharedSecret = process.env.N8N_SHARED_SECRET;

  if (!webhookUrl) {
    return respuestaMock();
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-shared-secret": sharedSecret || ""
      },
      body: JSON.stringify(datos)
    });

    if (!response.ok) {
      const detalle = await response.text().catch(() => "");
      console.error(`n8n respondió ${response.status}:`, detalle.slice(0, 200));
      return respuestaMock(
        `n8n no respondió correctamente (${response.status}). Revise que el flujo esté activo y la URL use /webhook/ (no /webhook-test/).`
      );
    }

    const resultado = await response.json();
    return {
      modo: resultado.modo || "n8n",
      mensaje: resultado.mensaje || "Petición procesada por n8n.",
      linkDocumento: resultado.linkDocumento || resultado.linkGoogleDoc || null,
      estado: resultado.estado || "recibida"
    };
  } catch (error) {
    console.error("Error al conectar con n8n:", error.message);
    return respuestaMock(
      "No fue posible contactar n8n. Verifique la URL del webhook y que el flujo esté publicado."
    );
  }
}
  
  module.exports = {
    enviarPeticionAN8n
  };