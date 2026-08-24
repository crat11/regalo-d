// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  //{ text: "Aqui estan tus flores mi amor!", time: 5 },
  //{ text: "TE AMO MADENLAY!", time: 7 },
  { text: "Yo te conocí en primavera, me miraste tú de primera", time: 2 },
  { text: "De un verano eterno me enamoré", time: 6 },
  { text: "Y esa despedida en septiembre, en octubre sí que se siente", time: 12 },
  { text: "Noviembre sin ti me dolió también", time: 15 },
  { text: "Llegará diciembre, sigues en mi mente ", time: 20.8 },
  { text: "Fueron seis meses y por fin volveré a verte ", time: 24.5 },
  { text: "Llegará febrero, yo seré el primero", time: 31.5},
  { text: "En darte flores y decirte que te quiero", time: 34.5 },
  { text: "Puede que pase un año más de una vez", time: 39.5 },
  { text: "Sin que te pueda ver, pero el amor es más fuerte", time: 45.5 },
  { text: "Puede que el tiempo nos aleje otra vez ", time: 49.5 },
  { text: "Sin saber dónde estés, pero el amor es más fuerte ", time: 54.5 },
  { text: "Oh-oh-oh-oh, oh-oh, oh-oh ", time: 61.5 },
  { text: "Te esperaré porque el amor es más fuerte", time: 65.5 },
  { text: "Ya les dije a mis amigos,Yo no necesito a nadie, sólo tú estás en mi mente", time: 71.5 },
  { text: "Mil kilómetros se restan Cuando dos almas se suman, a los lejos puedo verte ", time: 76.5 },
  { text: "Sólo pienso, sólo pienso en ti Sólo pienso, sólo pienso en ti  ", time: 80.5 },
  { text: "Ya mis primos saben tu apellido Que por ti yo estoy perdido ", time: 85.5 },
  { text: "Espero que también te pase a ti ", time: 86.8 },
  { text: "Llegará diciembre, sigues en mi mente ", time: 89.6 },
  { text: "Fueron seis meses y por fin volveré a verte ", time: 96.5 },
  { text: "Llegará febrero, yo seré el primero", time: 101.5},
  { text: "En darte flores y decirte que te quiero", time: 104.5 },
  { text: "Puede que pase un año más de una vez", time: 110.5 },
  { text: "Sin que te pueda ver, pero el amor es más fuerte", time: 115.5 },
  { text: "Puede que el tiempo nos aleje otra vez ", time: 119.5 },
  { text: "Sin saber dónde estés, pero el amor es más fuerte ", time: 124.5 },
  { text: "Oh-oh-oh-oh, oh-oh, oh-oh ", time: 130.5 },
  { text: "Te esperaré porque el amor es más fuerte", time: 135.5 },
  { text: "Oh-oh-oh-oh, oh-oh, oh-oh ", time: 141.5 },
  { text: "Te esperaré porque el amor es más fuerte", time: 146.5 },
  { text: "Yo te conocí en primavera, me miraste tú de primera", time: 152.5 },
  { text: "CON MUCHO CARIÑO PARA TI, DANNA", time: 156.5 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.8; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 8s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 8000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);