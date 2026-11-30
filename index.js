const { getPelis } = require('./pelis.js');

// Función para procesar los argumentos crudos de la terminal
function parseArguments(argv) {
  const options = {};

  argv.forEach((arg, index) => {
    if (arg === '--sort') {
      options.sort = argv[index + 1];
    }
    if (arg === '--search') {
      options.search = argv[index + 1];
    }
    if (arg === '--tag') {
      options.tag = argv[index + 1];
    }
  });

  return options;
}

function main() {
  // process.argv contiene todos los argumentos.
  // Los dos primeros son la ruta de Node y la ruta del archivo ejecutado.
  // Usamos slice(2) para quedarnos solo con los argumentos útiles (ej: --sort title)
  const argumentosParseados = parseArguments(process.argv.slice(2));

  // Delegamos la lógica a pelis.js pasándole el objeto con las opciones
  const resultado = getPelis(argumentosParseados);

  // Imprimimos el resultado con formato de tabla para que sea más legible
  console.table(resultado);
}

// Ejecutamos la función principal
main();