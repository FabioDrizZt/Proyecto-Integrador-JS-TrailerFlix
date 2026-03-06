/**
 * TRAILERFLIX - Detalle de película/serie (movie.html)
 * Completa la lógica para obtener el id desde la URL y cargar los detalles desde la API.
 */

// Mismo origen si abres desde http://localhost:3001
const API_BASE = ''

// Contenedor donde se mostrarán los detalles (clase .movie-details en movie.html)
const movieDetailsContainer = document.querySelector('.movie-details')

/**
 * TODO: Obtener el id de la película desde la URL.
 * Ayuda: window.location.search devuelve "?id=3". Usa new URLSearchParams(window.location.search)
 * y luego .get('id'). Convierte a número con parseInt(params.get('id'), 10).
 */
const params = new URLSearchParams(window.location.search)
const movieId = parseInt(params.get('id'), 10)  // Si no hay id, movieId será NaN (debes manejarlo si quieres)

/**
 * TODO: Cargar los detalles de la película/serie desde la API y mostrarlos en movieDetailsContainer.
 * 1) Hacer fetch a `${API_BASE}/api/contenido/${movieId}` (GET).
 * 2) Si response.ok es false y response.status === 404: mostrar mensaje "Película no encontrada".
 * 3) Si response.ok es true: obtener movie con response.json() y asignar el HTML de la plantilla a movieDetailsContainer.innerHTML.
 * 4) Rellena la plantilla con: movie.poster, movie.titulo, movie.resumen, movie.trailer, movie.reparto
 * 5) En catch: mostrar mensaje de error en movieDetailsContainer.
 */
const getMovieDetails = async () => {
  // Plantilla de ejemplo para cuando tengas el objeto movie (sustituye TITULO, POSTER, etc. por movie.titulo, movie.poster, ...):
  // movieDetailsContainer.innerHTML = `
  //     <div class="movie-poster">
  //       <img src="POSTER" alt="TITULO" />
  //     </div>
  //     <div class="movie-info">
  //       <h2>TITULO</h2>
  //       <p><strong>Resumen:</strong> RESUMEN</p>
  //       <iframe width="560" height="315" src="TRAILER" frameborder="0" allowfullscreen></iframe>
  //       <p><strong>Reparto:</strong> REPARTO</p>
  //     </div>
  //   `
  // Tu código aquí
}

// Llamada al cargar la página
getMovieDetails()
