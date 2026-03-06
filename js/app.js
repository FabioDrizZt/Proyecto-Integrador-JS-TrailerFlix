/**
 * TRAILERFLIX - Catálogo (index.html)
 * Completa las funciones indicadas. No borres las variables ni las referencias al DOM que ya están declaradas.
 */

// Lista de géneros para agrupar el contenido (ya ordenada). Cada ítem del API tiene la propiedad "gen" que coincide con uno de estos.
const generos = ['Ciencia Ficción', 'Drama', 'Suceso Real', 'Suspenso', 'Fantasía', 'Familia', 'Acción', 'Terror', 'Aventura'].sort()

// Si abres la página desde http://localhost:3001 deja ''; si abres por archivo usa 'http://localhost:3001'
const API_BASE = ''
const URL = `${API_BASE}/api/contenido`

// Variables para guardar el catálogo y el HTML que irás construyendo (opcional usarlas así)
let contenido
let armoHTML

// Referencia al contenedor donde se mostrará el catálogo (clase .container en index.html)
const container = document.querySelector('.container')

/**
 * TODO: Retornar el HTML de una tarjeta para un ítem del catálogo.
 * @param {Object} contenido - Un objeto con: id, poster, titulo, categoria (y más)
 * @returns {string} HTML de la tarjeta
 * Rellena la plantilla con: contenido.id, contenido.poster, contenido.titulo, contenido.categoria
 */
const retornoCard = (contenido) => {
  // Plantilla de ejemplo (sustituye los valores por las propiedades del objeto contenido):
  // return `<div class="card">
  //           <a href="movie.html?id=ID">
  //             <div class="card-picture">
  //                 <img src="POSTER" alt="TITULO" title="TITULO">
  //             </div>
  //             <div class="card-bottom">
  //                 <p class="card-bottom-title">TITULO</p>
  //                 <p>CATEGORIA</p>
  //             </div>
  //           </a>
  //         </div>`
  return ''
}

/**
 * TODO: Retornar el HTML de un mensaje de error cuando falle el fetch.
 */
const retornoError = () => {
  // Plantilla de ejemplo (puedes cambiar los textos):
  // return `<div class="error">
  //             <h1 class="red-text">La función está demorada</h1>
  //             <p>Estamos haciendo algunos ajustes 🍿</p>
  //             <p>Intenta nuevamente en algunos instantes... 🎞</p>
  //         </div>`
  return ''
}

/**
 * TODO: Retornar el HTML de la sección de un género (título de la sección).
 * @param {string} gen - Nombre del género (ej. "Drama", "Ciencia Ficción")
 * @returns {string} HTML del artículo de género
 * Rellena la plantilla con la variable gen.
 */
const retornoGenero = (gen) => {
  // Plantilla de ejemplo:
  // return `<article class="genero">
  //             <h2>GEN</h2>
  //         </article>`
  return ''
}

/**
 * TODO: Cargar el catálogo desde la API y mostrar el contenido agrupado por género.
 * 1) Usar fetch(URL) para obtener los datos (GET /api/contenido).
 * 2) Convertir la respuesta a JSON (response.json() o await response.json()).
 * 3) Guardar el array en la variable "contenido".
 * 4) Inicializar armoHTML = '' (o similar).
 * 5) Para cada género en "generos", filtrar "contenido" con .filter(cont => cont.gen === gen).
 * 6) Si ese género tiene ítems (resultado.length > 0), agregar a armoHTML: retornoGenero(gen) y luego
 *    para cada ítem del resultado agregar retornoCard(ítem).
 * 7) Al final, asignar container.innerHTML = armoHTML.
 * 8) En catch: container.innerHTML = retornoError()
 * 9) Puedes usar try/catch y async/await, o .then()/.catch().
 */
const getContenido = async (URL) => {
  // Tu código aquí
}

// Llamada inicial para cargar el catálogo al abrir la página
getContenido(URL)
