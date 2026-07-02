/* ============================================================================
   MUSEO DE LAS MATEMÁTICAS — ARCHIVO DE CONTENIDOS
   ----------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para agregar recursos.
   No hace falta saber programar: copia un bloque, cambia los textos y listo.

   CÓMO AGREGAR UN RECURSO
   -----------------------
   Copia uno de los bloques de CONTENIDOS y modifícalo:

     {
       titulo:      "Nombre que se ve en la carátula",
       descripcion: "Frase corta que aparece al pasar el mouse",
       categoria:   "sumas-restas",          // debe coincidir con un id de CATEGORIAS
       tipo:        "juego",                  // juego | video | web | app | descarga
       imagen:      "assets/portadas/foto.jpg", // ruta de imagen, o "" para usar color
       url:         "https://...",            // enlace al juego, web, app o video
       destacado:   true                      // true para que salga en el carrusel grande
     },

   TIPOS DISPONIBLES (cambian el color del distintivo y el ícono):
     "juego"    -> 🎮  Juego interactivo / app de juegos
     "video"    -> ▶   Video (si es de YouTube se abre dentro del museo)
     "web"      -> 🌐  Página o recurso web externo
     "app"      -> 📱  Aplicación / herramienta
     "descarga" -> ⬇   Archivo descargable (PDF, ZIP, etc.)

   NOTA SOBRE VIDEOS DE YOUTUBE:
     Pega el enlace normal del video, por ejemplo:
        https://www.youtube.com/watch?v=ABC123
     El museo lo reproduce dentro de una ventana, sin salir de la página.
   ========================================================================== */


/* 1) CATEGORÍAS  → cada una se muestra como una fila de carrusel. */
const CATEGORIAS = [
  { id: "sumas-restas",      nombre: "Sumas y Restas",          descripcion: "Practica el cálculo con juegos y actividades." },
  { id: "multiplicar",       nombre: "Multiplicar y Dividir",   descripcion: "Domina las tablas y el reparto." },
  { id: "fracciones",        nombre: "Fracciones",              descripcion: "Partes, mitades y equivalencias." },
  { id: "geometria",         nombre: "Geometría",               descripcion: "Figuras, ángulos y formas del mundo." },
  { id: "sistema-numerico",  nombre: "Sistema Numérico",        descripcion: "Cómo se construyen y leen los números." },
  { id: "sistema-romano",    nombre: "Numeración Romana",       descripcion: "Leer y escribir con números romanos." },
  { id: "juegos",            nombre: "Juegos y Retos",          descripcion: "Diviértete pensando y resolviendo." },
  { id: "videos",            nombre: "Videos y Documentales",   descripcion: "Mira y aprende con contenido audiovisual." },
  { id: "historia",          nombre: "Historia y Curiosidades", descripcion: "El origen y los misterios de los números." },
  { id: "album",             nombre: "Álbum de las Matemáticas", descripcion: "Material de apoyo para el álbum." }
];


/* 2) CONTENIDOS  → cada objeto es una carátula. */
const CONTENIDOS = [

  /* ---------- SUMAS Y RESTAS ---------- */
  { titulo: "El Tren de las Sumas",        descripcion: "Suma vagones y llega a la estación correcta.",        categoria: "sumas-restas", tipo: "juego", imagen: "", url: "https://www.cokitos.com/sumas-con-trenes/play/", destacado: true },
  { titulo: "Restas Espaciales",           descripcion: "Resta para apagar los meteoritos antes de chocar.",   categoria: "sumas-restas", tipo: "juego", imagen: "", url: "https://www.cokitos.com/restar-numeros-de-una-cifra/play/", destacado: false },
  { titulo: "Sumar Llevando",              descripcion: "Aprende el truco de llevar paso a paso.",              categoria: "sumas-restas", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=Z6Q9o0Q0Q0Q", destacado: false },
  { titulo: "Calculadora de Práctica",     descripcion: "Genera ejercicios infinitos de suma y resta.",         categoria: "sumas-restas", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/numbers/math-trainer-integers.html", destacado: false },
  { titulo: "Carrera de Números",          descripcion: "Resuelve rápido y gana la carrera.",                   categoria: "sumas-restas", tipo: "juego", imagen: "", url: "https://www.arcademics.com/games/grand-prix", destacado: false },
  { titulo: "Globos de Sumar",             descripcion: "Explota el globo con el resultado correcto.",           categoria: "sumas-restas", tipo: "juego", imagen: "", url: "https://www.cokitos.com/globos-de-sumas/play/", destacado: false },
  { titulo: "La Resta sin Prestar",        descripcion: "Video explicativo con ejemplos sencillos.",             categoria: "sumas-restas", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=Q1Q1Q1Q1Q1Q", destacado: false },
  { titulo: "Sumas hasta 100",             descripcion: "Reto de velocidad con números grandes.",                categoria: "sumas-restas", tipo: "app",   imagen: "", url: "https://www.mathgames.com/skill/1.4-addition-up-to-100", destacado: false },
  { titulo: "Pirámides de Sumas",          descripcion: "Completa la pirámide sumando los bloques.",             categoria: "sumas-restas", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/numbers/number-pyramid.html", destacado: false },
  { titulo: "Sumas y Restas Mixtas",       descripcion: "Combina ambas operaciones en un solo reto.",            categoria: "sumas-restas", tipo: "juego", imagen: "", url: "https://www.cokitos.com/category/juegos-de-matematicas/sumas-y-restas/", destacado: false },

  /* ---------- MULTIPLICAR Y DIVIDIR ---------- */
  { titulo: "Tablas de Multiplicar",       descripcion: "Practica todas las tablas con un juego dinámico.",      categoria: "multiplicar", tipo: "juego", imagen: "", url: "https://www.tablasdemultiplicar.com/juegos-de-tablas-de-multiplicar.html", destacado: true },
  { titulo: "El Reparto Justo",            descripcion: "Divide en partes iguales y reparte sin sobras.",        categoria: "multiplicar", tipo: "app",   imagen: "", url: "https://www.cokitos.com/category/juegos-de-matematicas/division/", destacado: false },
  { titulo: "Multiplicación con Áreas",    descripcion: "Visualiza la multiplicación como rectángulos.",         categoria: "multiplicar", tipo: "web",   imagen: "", url: "https://www.geogebra.org/m/xnz9pj7e", destacado: false },
  { titulo: "Batalla de Tablas",           descripcion: "Compite respondiendo multiplicaciones.",                categoria: "multiplicar", tipo: "juego", imagen: "", url: "https://www.arcademics.com/games/meteor", destacado: false },
  { titulo: "¿Por qué funciona dividir?",  descripcion: "Video corto que explica la división con ejemplos.",      categoria: "multiplicar", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=KGMf314LUc0", destacado: false },
  { titulo: "Carrera de Multiplicar",      descripcion: "Acelera tu coche resolviendo productos.",               categoria: "multiplicar", tipo: "juego", imagen: "", url: "https://www.arcademics.com/games/grand-prix-multiplication", destacado: false },
  { titulo: "Tabla Pitagórica",            descripcion: "Descubre los patrones de la tabla de doble entrada.",    categoria: "multiplicar", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/tables.html", destacado: false },
  { titulo: "División con Resto",          descripcion: "Aprende qué hacer cuando sobra.",                       categoria: "multiplicar", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=R2R2R2R2R2R", destacado: false },
  { titulo: "Múltiplos y Divisores",       descripcion: "Encuentra múltiplos comunes en un juego.",              categoria: "multiplicar", tipo: "app",   imagen: "", url: "https://www.mathgames.com/skill/4.31-multiples", destacado: false },
  { titulo: "Pesca de Productos",          descripcion: "Pesca el pez con la respuesta correcta.",               categoria: "multiplicar", tipo: "juego", imagen: "", url: "https://www.cokitos.com/tablas-de-multiplicar-pesca/play/", destacado: false },

  /* ---------- FRACCIONES ---------- */
  { titulo: "Pizza de Fracciones",         descripcion: "Corta la pizza y aprende mitades y cuartos.",           categoria: "fracciones", tipo: "juego", imagen: "", url: "https://www.cokitos.com/fracciones-con-pizzas/play/", destacado: true },
  { titulo: "Muro de Fracciones",          descripcion: "Compara fracciones con barras de colores.",             categoria: "fracciones", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/numbers/fractions-interactive.html", destacado: false },
  { titulo: "Fracciones Equivalentes",     descripcion: "Descubre cuándo dos fracciones valen lo mismo.",        categoria: "fracciones", tipo: "app",   imagen: "", url: "https://phet.colorado.edu/sims/html/fraction-matcher/latest/fraction-matcher_es.html", destacado: false },
  { titulo: "Construye una Fracción",      descripcion: "Simulación interactiva para crear fracciones.",         categoria: "fracciones", tipo: "app",   imagen: "", url: "https://phet.colorado.edu/sims/html/build-a-fraction/latest/build-a-fraction_es.html", destacado: false },
  { titulo: "Sumar Fracciones",            descripcion: "Aprende a sumar con igual y distinto denominador.",      categoria: "fracciones", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=F3F3F3F3F3F", destacado: false },
  { titulo: "Fracciones en la Recta",      descripcion: "Ubica fracciones en la recta numérica.",                categoria: "fracciones", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/numbers/fractions-number-line.html", destacado: false },
  { titulo: "Memoria de Fracciones",       descripcion: "Empareja la fracción con su dibujo.",                   categoria: "fracciones", tipo: "juego", imagen: "", url: "https://www.cokitos.com/memoria-de-fracciones/play/", destacado: false },
  { titulo: "Decimales y Fracciones",      descripcion: "Convierte de una forma a la otra.",                     categoria: "fracciones", tipo: "app",   imagen: "", url: "https://www.mathgames.com/skill/4.95-convert-fractions-to-decimals", destacado: false },

  /* ---------- GEOMETRÍA ---------- */
  { titulo: "Geoplano Virtual",            descripcion: "Crea figuras estirando ligas en una cuadrícula.",        categoria: "geometria", tipo: "app",   imagen: "", url: "https://apps.mathlearningcenter.org/geoboard/", destacado: true },
  { titulo: "Caza de Ángulos",             descripcion: "Identifica ángulos rectos, agudos y obtusos.",           categoria: "geometria", tipo: "juego", imagen: "", url: "https://www.mathplayground.com/alien_angles.html", destacado: false },
  { titulo: "Tangram Clásico",             descripcion: "Arma figuras con las 7 piezas del tangram.",             categoria: "geometria", tipo: "juego", imagen: "", url: "https://www.mathplayground.com/tangrams.html", destacado: false },
  { titulo: "Cuerpos Geométricos 3D",      descripcion: "Gira prismas y pirámides en 3 dimensiones.",             categoria: "geometria", tipo: "web",   imagen: "", url: "https://www.geogebra.org/3d", destacado: false },
  { titulo: "Simetría y Reflejos",         descripcion: "Crea patrones simétricos como en un espejo.",            categoria: "geometria", tipo: "app",   imagen: "", url: "https://apps.mathlearningcenter.org/pattern-shapes/", destacado: false },
  { titulo: "Perímetro y Área",            descripcion: "Mide el contorno y la superficie de figuras.",           categoria: "geometria", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/geometry/perimeter.html", destacado: false },
  { titulo: "El Mundo de los Polígonos",   descripcion: "Triángulos, cuadrados y más, explicados.",               categoria: "geometria", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=P0P0P0P0P0P", destacado: false },
  { titulo: "Dibuja con Coordenadas",      descripcion: "Encuentra puntos en el plano cartesiano.",               categoria: "geometria", tipo: "juego", imagen: "", url: "https://www.mathplayground.com/locate_aliens.html", destacado: false },
  { titulo: "Reloj de Ángulos",            descripcion: "Relaciona la hora con los ángulos.",                     categoria: "geometria", tipo: "app",   imagen: "", url: "https://apps.mathlearningcenter.org/clock/", destacado: false },

  /* ---------- SISTEMA NUMÉRICO ---------- */
  { titulo: "Salto del Gitano",            descripcion: "Animación clásica del museo sobre el conteo.",           categoria: "sistema-numerico", tipo: "juego", imagen: "", url: "#", destacado: true },
  { titulo: "Unidades, Decenas, Centenas", descripcion: "Agrupa bloques y entiende el valor posicional.",         categoria: "sistema-numerico", tipo: "app",   imagen: "", url: "https://apps.mathlearningcenter.org/number-pieces/", destacado: false },
  { titulo: "La Recta Numérica",           descripcion: "Ubica números y descubre el orden.",                     categoria: "sistema-numerico", tipo: "app",   imagen: "", url: "https://apps.mathlearningcenter.org/number-line/", destacado: false },
  { titulo: "Sistema Decimal Explicado",   descripcion: "Por qué contamos de diez en diez.",                      categoria: "sistema-numerico", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=rDDaEVcwIJM", destacado: false },
  { titulo: "Números Pares e Impares",     descripcion: "Clasifica números en un juego rápido.",                  categoria: "sistema-numerico", tipo: "juego", imagen: "", url: "https://www.mathgames.com/skill/1.93-even-and-odd-numbers", destacado: false },
  { titulo: "Mayor, Menor o Igual",        descripcion: "Compara números con los símbolos correctos.",            categoria: "sistema-numerico", tipo: "juego", imagen: "", url: "https://www.cokitos.com/mayor-menor-o-igual/play/", destacado: false },
  { titulo: "El Ábaco Interactivo",        descripcion: "Cuenta y representa números con el ábaco.",               categoria: "sistema-numerico", tipo: "app",   imagen: "", url: "https://www.mathsisfun.com/numbers/abacus.html", destacado: false },
  { titulo: "Sistema Binario",             descripcion: "Cómo cuentan las computadoras con 0 y 1.",                categoria: "sistema-numerico", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/binary-number-system.html", destacado: false },

  /* ---------- NUMERACIÓN ROMANA ---------- */
  { titulo: "Números Romanos: lo básico",  descripcion: "De I a M, aprende a combinarlos.",                       categoria: "sistema-romano", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/roman-numerals.html", destacado: true },
  { titulo: "Conversor Romano",            descripcion: "Escribe un número y míralo en romano al instante.",       categoria: "sistema-romano", tipo: "app",   imagen: "", url: "https://www.rapidtables.com/convert/number/roman-numerals-converter.html", destacado: false },
  { titulo: "Reto del Coliseo",            descripcion: "Resuelve acertijos con números romanos.",                categoria: "sistema-romano", tipo: "juego", imagen: "", url: "https://www.cokitos.com/numeros-romanos/play/", destacado: false },
  { titulo: "Historia del Sistema Romano", descripcion: "De dónde vienen estos símbolos.",                        categoria: "sistema-romano", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=T0T0T0T0T0T", destacado: false },
  { titulo: "Relojes Romanos",             descripcion: "Lee la hora en relojes con números romanos.",            categoria: "sistema-romano", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/time.html", destacado: false },
  { titulo: "Memoria Romana",              descripcion: "Empareja el número con su forma romana.",                 categoria: "sistema-romano", tipo: "juego", imagen: "", url: "https://www.cokitos.com/category/juegos-de-matematicas/numeros-romanos/", destacado: false },

  /* ---------- JUEGOS Y RETOS ---------- */
  { titulo: "Laberinto Matemático",        descripcion: "Programa al personaje resolviendo retos lógicos.",       categoria: "juegos", tipo: "juego", imagen: "", url: "https://blockly.games/maze", destacado: true },
  { titulo: "Sudoku para Niños",           descripcion: "Lógica con números del 1 al 9.",                         categoria: "juegos", tipo: "juego", imagen: "", url: "https://www.mathplayground.com/sudoku.html", destacado: false },
  { titulo: "2048",                        descripcion: "Une potencias de 2 hasta llegar a 2048.",                categoria: "juegos", tipo: "juego", imagen: "", url: "https://play2048.co/", destacado: false },
  { titulo: "Torres de Hanói",             descripcion: "El clásico reto de mover discos.",                       categoria: "juegos", tipo: "juego", imagen: "", url: "https://www.mathsisfun.com/games/towerofhanoi.html", destacado: false },
  { titulo: "Pensamiento Lógico",          descripcion: "Acertijos para entrenar la mente.",                      categoria: "juegos", tipo: "web",   imagen: "", url: "https://www.mathplayground.com/logic_games.html", destacado: false },
  { titulo: "Tetris de Números",           descripcion: "Encaja bloques y suma puntos.",                          categoria: "juegos", tipo: "juego", imagen: "", url: "https://www.mathplayground.com/tens_frame.html", destacado: false },
  { titulo: "Cuadrado Mágico",             descripcion: "Logra que todas las filas sumen igual.",                 categoria: "juegos", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/magic-square-puzzles.html", destacado: false },
  { titulo: "Ajedrez Matemático",          descripcion: "Estrategia y lógica sobre el tablero.",                  categoria: "juegos", tipo: "juego", imagen: "", url: "https://www.chesskid.com/", destacado: false },
  { titulo: "Conecta los Patrones",        descripcion: "Descubre qué sigue en la secuencia.",                    categoria: "juegos", tipo: "juego", imagen: "", url: "https://www.mathplayground.com/pattern_quest.html", destacado: false },

  /* ---------- VIDEOS Y DOCUMENTALES ---------- */
  { titulo: "Historia de los Números",     descripcion: "El origen de la numeración, en pocos minutos.",          categoria: "videos", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=cZH0YnFpjwU", destacado: true },
  { titulo: "El número Pi",                descripcion: "¿Qué es Pi y por qué es tan famoso?",                     categoria: "videos", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=cC0fZ_lkFpQ", destacado: false },
  { titulo: "La sucesión de Fibonacci",    descripcion: "Los números que aparecen en la naturaleza.",             categoria: "videos", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=SjSHVDfXHQ4", destacado: false },
  { titulo: "El infinito explicado",       descripcion: "Una idea enorme contada de forma simple.",               categoria: "videos", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=elvOZm0d4H0", destacado: false },
  { titulo: "Matemáticas en la Naturaleza", descripcion: "Patrones y simetrías a tu alrededor.",                  categoria: "videos", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=kkGeOWYOFoA", destacado: false },
  { titulo: "El Teorema de Pitágoras",     descripcion: "Demostración visual paso a paso.",                       categoria: "videos", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=YompsDlEdtc", destacado: false },
  { titulo: "¿Para qué sirven las mates?", descripcion: "Matemáticas en la vida cotidiana.",                      categoria: "videos", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=V0V0V0V0V0V", destacado: false },

  /* ---------- HISTORIA Y CURIOSIDADES ---------- */
  { titulo: "El Cero: una gran idea",      descripcion: "Cómo la nada se volvió un número.",                      categoria: "historia", tipo: "web",   imagen: "", url: "https://www.bbc.com/mundo/noticias-41420516", destacado: true },
  { titulo: "Pitágoras y su teorema",      descripcion: "El triángulo más famoso de la historia.",                categoria: "historia", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=YompsDlEdtc", destacado: false },
  { titulo: "Matemáticas Mayas",           descripcion: "Un sistema numérico con puntos y barras.",               categoria: "historia", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/games/mayan-numbers.html", destacado: false },
  { titulo: "El número de oro",            descripcion: "La proporción áurea en el arte y la vida.",               categoria: "historia", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/numbers/golden-ratio.html", destacado: false },
  { titulo: "Arquímedes",                  descripcion: "El genio que gritó ¡Eureka!",                            categoria: "historia", tipo: "video", imagen: "", url: "https://www.youtube.com/watch?v=W0W0W0W0W0W", destacado: false },
  { titulo: "Curiosidades de los Números", descripcion: "Datos sorprendentes para presumir.",                     categoria: "historia", tipo: "web",   imagen: "", url: "https://www.mathsisfun.com/numbers/number-curiosities.html", destacado: false },

  /* ---------- ÁLBUM DE LAS MATEMÁTICAS ---------- */
  { titulo: "Guía del Álbum (PDF)",        descripcion: "Material descargable de apoyo para el álbum.",           categoria: "album", tipo: "descarga", imagen: "", url: "#", destacado: false },
  { titulo: "Láminas para Colorear",       descripcion: "Imprime y colorea números y figuras.",                  categoria: "album", tipo: "descarga", imagen: "", url: "#", destacado: false },
  { titulo: "Actividades Complementarias", descripcion: "Ejercicios para reforzar cada tema del álbum.",          categoria: "album", tipo: "web",      imagen: "", url: "#", destacado: false },
  { titulo: "Cromos Coleccionables",       descripcion: "Las figuritas digitales del álbum.",                     categoria: "album", tipo: "web",      imagen: "", url: "#", destacado: false },
  { titulo: "Mapa del Museo",              descripcion: "Recorre todas las salas y temas.",                       categoria: "album", tipo: "web",      imagen: "", url: "#", destacado: false }
];
