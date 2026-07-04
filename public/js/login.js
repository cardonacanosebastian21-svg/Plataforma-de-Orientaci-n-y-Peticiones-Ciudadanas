async function iniciarSesion(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const resultado = document.getElementById("resultadoLogin");

  resultado.textContent = "Validando credenciales...";

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      resultado.textContent = data.mensaje || "No fue posible iniciar sesión.";
      return;
    }

    localStorage.setItem("tokenPractica", data.tokenPractica);
    localStorage.setItem("usuarioPractica", JSON.stringify(data.usuario));

    resultado.innerHTML = `
      <p><strong>Bienvenido:</strong> ${data.usuario.nombre}</p>
      <p><strong>Rol:</strong> ${data.usuario.rol}</p>
      <p><strong>Token:</strong> ${data.tokenPractica}</p>
    `;
  } catch (error) {
    resultado.textContent = "No fue posible conectar con el backend.";
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("formLogin").addEventListener("submit", iniciarSesion);
});
