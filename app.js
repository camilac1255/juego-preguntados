// ── Datos del juego ──
const PREGUNTAS = [
  {
    pregunta: "¿Cuál es la capital de Francia?",
    opciones: ["Berlín", "Madrid", "París", "Roma"],
    correcta: 2,
  },
  {
    pregunta: "¿En qué planeta vivimos?",
    opciones: ["Marte", "Tierra", "Júpiter", "Venus"],
    correcta: 1,
  },
  {
    pregunta: "¿Quién pintó la Mona Lisa?",
    opciones: ["Picasso", "Van Gogh", "Leonardo da Vinci", "Michelangelo"],
    correcta: 2,
  },
  {
    pregunta: "¿Cuál es el océano más grande del mundo?",
    opciones: ["Atlántico", "Índico", "Ártico", "Pacífico"],
    correcta: 3,
  },
  {
    pregunta: "¿Cuántos continentes hay en el mundo?",
    opciones: ["5", "6", "7", "8"],
    correcta: 2,
  },
];

// ── Estado del juego ──
let indicePreguntaActual = 0;
let puntaje = 0;
let respondiendo = false;

// ── Referencias al DOM ──
const pantallaBienvenida = document.getElementById("pantalla-bienvenida");
const pantallaJuego = document.getElementById("pantalla-juego");
const pantallaResultados = document.getElementById("pantalla-resultados");

const btnComenzar = document.getElementById("btn-comenzar");
const btnReiniciar = document.getElementById("btn-reiniciar");

const indicadorProgreso = document.getElementById("indicador-progreso");
const puntajeActual = document.getElementById("puntaje-actual");
const textoPregunta = document.getElementById("texto-pregunta");
const opcionesContenedor = document.getElementById("opciones-contenedor");
const botonesOpcion = opcionesContenedor.querySelectorAll(".btn--opcion");

const mensajeResultado = document.getElementById("mensaje-resultado");
const mensajeExtra = document.getElementById("mensaje-extra");

// ── Navegación entre pantallas ──
function mostrarPantalla(pantalla) {
  [pantallaBienvenida, pantallaJuego, pantallaResultados].forEach((el) => {
    el.classList.remove("pantalla--activa");
  });
  pantalla.classList.add("pantalla--activa");
}

// ── Lógica del juego ──
function iniciarJuego() {
  indicePreguntaActual = 0;
  puntaje = 0;
  respondiendo = false;
  actualizarPuntaje();
  mostrarPregunta();
  mostrarPantalla(pantallaJuego);
}

function actualizarPuntaje() {
  puntajeActual.textContent = puntaje;
}

function mostrarPregunta() {
  const pregunta = PREGUNTAS[indicePreguntaActual];
  const total = PREGUNTAS.length;

  indicadorProgreso.textContent = `Pregunta ${indicePreguntaActual + 1} de ${total}`;
  textoPregunta.textContent = pregunta.pregunta;

  botonesOpcion.forEach((boton, indice) => {
    boton.textContent = pregunta.opciones[indice];
    boton.disabled = false;
    boton.classList.remove("btn--opcion--correcta", "btn--opcion--incorrecta");
  });

  respondiendo = false;
}

function seleccionarRespuesta(indiceSeleccionado) {
  if (respondiendo) return;
  respondiendo = true;

  const pregunta = PREGUNTAS[indicePreguntaActual];
  const esCorrecta = indiceSeleccionado === pregunta.correcta;

  botonesOpcion.forEach((boton, indice) => {
    boton.disabled = true;
    if (indice === pregunta.correcta) {
      boton.classList.add("btn--opcion--correcta");
    } else if (indice === indiceSeleccionado && !esCorrecta) {
      boton.classList.add("btn--opcion--incorrecta");
    }
  });

  if (esCorrecta) {
    puntaje++;
    actualizarPuntaje();
  }

  setTimeout(() => {
    indicePreguntaActual++;
    if (indicePreguntaActual < PREGUNTAS.length) {
      mostrarPregunta();
    } else {
      mostrarResultados();
    }
  }, 1200);
}

function mostrarResultados() {
  const total = PREGUNTAS.length;
  const porcentaje = Math.round((puntaje / total) * 100);

  mensajeResultado.textContent = `¡Lograste ${puntaje} de ${total} respuestas correctas!`;

  if (puntaje === total) {
    mensajeExtra.textContent = "¡Perfecto! Sos un crack de la cultura general.";
  } else if (puntaje >= total * 0.6) {
    mensajeExtra.textContent = "¡Muy bien! Tenés buen nivel.";
  } else if (puntaje >= total * 0.4) {
    mensajeExtra.textContent = "¡Buen intento! Seguí practicando.";
  } else {
    mensajeExtra.textContent = "No te rindas, la próxima va a ser mejor.";
  }

  mostrarPantalla(pantallaResultados);
}

function reiniciarJuego() {
  indicePreguntaActual = 0;
  puntaje = 0;
  respondiendo = false;
  actualizarPuntaje();
  mostrarPantalla(pantallaBienvenida);
}

// ── Event listeners ──
btnComenzar.addEventListener("click", iniciarJuego);
btnReiniciar.addEventListener("click", reiniciarJuego);

botonesOpcion.forEach((boton) => {
  boton.addEventListener("click", () => {
    seleccionarRespuesta(Number(boton.dataset.indice));
  });
});
