export async function obtenerConsejo() {
  try {
    const respuesta = await fetch(`https://api.adviceslip.com/advice`);

    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }
    const respuestaJson = await respuesta.json();
    const { id, advice } = respuestaJson.slip;

    return {
      id,
      text: advice,
    };
  } catch {
    return {
      id: "",
      text: "No se pudo cargar el consejo",
    };
  }
}
