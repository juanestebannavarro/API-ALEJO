// DOM
const boton = document.getElementById("buscar");
const input = document.getElementById("playerId");
const resultado = document.getElementById("resultado");

// Jugadores y describcion: 
const jugadores = [
  {
    id: 1,
    nombre: "Lionel Messi",
    equipo: "Inter Miami",
    descripcion: "Delantero argentino considerado uno de los mejores de la historia por su visión, regate y capacidad goleadora."
  },
  {
    id: 2,
    nombre: "Cristiano Ronaldo",
    equipo: "Al Nassr",
    descripcion: "Delantero portugués reconocido por su potencia física, disciplina y gran capacidad goleadora."
  },
  {
    id: 3,
    nombre: "Neymar Jr.",
    equipo: "Al Hilal",
    descripcion: "Extremo brasileño famoso por su habilidad, creatividad y desequilibrio en el uno contra uno."
  },
  {
    id: 4,
    nombre: "Kylian Mbappé",
    equipo: "PSG",
    descripcion: "Delantero francés conocido por su increíble velocidad y definición frente al arco."
  },
  {
    id: 5,
    nombre: "Erling Haaland",
    equipo: "Manchester City",
    descripcion: "Delantero noruego con una impresionante capacidad goleadora y gran potencia física."
  },
  {
    id: 6,
    nombre: " Kevin De Bruyne ",
    equipo: " Manchester city ",
    descripcion: " Medio campista belga experto en asistencias y pases precisos de larga distancia ",
  },
  {
    id: 7,
    nombre: " Mohamed salah ",
    equipo: " Liverpool ",
    descripcion: " Extremo egipcio reconocido por su velocidad, regate y capacidad goleadora ",
  }, 
  {
    id: 8,
    nombre: " Vinicius Jr ",
    equipo: " Real Madrid ",
    descripcion: " Exrtremo brasileño destacado por su rapidez, desborde y crecimiento en el futbol europeo ",
  },
  {
    id: 9,
    nombre: " Jude Bellingham ",
    equipo: " Real madrid ",
    descripcion: " Mediocampista ingles joven con gran liderazgo, tecnica y llegada al gol ",
  },
  {
    id: 10,
    nombre: " Luka Modric ",
    equipo: " Real Madrid ",
    descripcion: " Mediocampista croata famoso por su vision de juego y control en el ritmo del partido ",
  },
];

// buscar jugador
function buscarJugador() {

  const idIngresado = parseInt(input.value);

  // Validación
  if (isNaN(idIngresado)) {
    resultado.innerHTML = `<p class="error">Por favor ingresa un número válido </p>`;
    return;
  }

  const jugador = jugadores.find(j => j.id === idIngresado);

  if (jugador) {
    resultado.innerHTML = `
      <div class="card">
        <h2>${jugador.nombre}</h2>
        <p><strong>Equipo:</strong> ${jugador.equipo}</p>
        <p><strong>Descripción:</strong> ${jugador.descripcion}</p>
      </div>
    `;
  } else {
    resultado.innerHTML = `<p class="error">Jugador no encontrado </p>`;
  }
}

// botón
boton.addEventListener("click", buscarJugador);

// tecla Enter
input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    buscarJugador();
  }
});