const submitBtn = document.querySelector(".advice-button");
const adviceText = document.querySelector(".advice-text");
const adviceId = document.querySelector(".advice-id");

lanzarConsulta(); // Llamada inicial para mostrar un consejo al cargar la página

submitBtn.addEventListener("click", () => {
  lanzarConsulta();
});

async function lanzarConsulta() {
  const datos = await obtenerConsejo();

  if (!datos) {
    adviceText.textContent = "No se pudo cargar el consejo";
    return;
  }
  adviceText.textContent = `"${datos.slip.advice}"`;
  adviceId.textContent = `ADVICE #${datos.slip.id}`;
}

async function obtenerConsejo() {
  try {
    const respuesta = await fetch(`https://api.adviceslip.com/advice`);

    if (!respuesta.ok) {
      // ok es true para códigos 200-299
      throw new Error(`Error HTTP ${respuesta.status}`);
    }

    return await respuesta.json();
  } catch (error) {
    return null;
  }
}
