
// Reemplaza los datos con los de tu repositorio
const usuario = "carmendm7";
const repo = "peli";
const rama = "main"; // o 'master' según tu repo
const archivo = "Los 100- temporada1 episodio1.mp4";

// Esta es la URL especial para archivos LFS
const urlVideo = `https://raw.githubusercontent.com/${usuario}/${repo}/${rama}/${archivo}`;

// Úsala en tu función de reproducir
reproducir(urlVideo, 'Temporada 1 • Episodio 1: Pilot');
