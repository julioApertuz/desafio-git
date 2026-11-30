const fs = require('fs');

// Función privada para leer el archivo JSON
function leerPeliculas() {
  const data = fs.readFileSync(__dirname + '/pelis.json', 'utf8');
  return JSON.parse(data);
}

// Función principal para filtrar y ordenar
function getPelis(options) {
  let peliculas = leerPeliculas();

  // 1. Filtrar por búsqueda de título (--search)
  if (options.search) {
    const searchLower = options.search.toLowerCase();
    peliculas = peliculas.filter((peli) =>
      peli.title.toLowerCase().includes(searchLower)
    );
  }

  // 2. Filtrar por tag específico (--tag)
  if (options.tag) {
    const tagLower = options.tag.toLowerCase();
    peliculas = peliculas.filter((peli) =>
      peli.tags.some((t) => t.toLowerCase() === tagLower)
    );
  }

  // 3. Ordenar por la propiedad indicada (--sort)
  if (options.sort) {
    const prop = options.sort;
    peliculas.sort((a, b) => {
      // Funciona tanto para texto (ej. title) como para números (ej. rating)
      if (a[prop] < b[prop]) return -1;
      if (a[prop] > b[prop]) return 1;
      return 0;
    });
  }

  return peliculas;
}

// Exportamos la función para que index.js pueda consumirla
module.exports = {
  getPelis
};
