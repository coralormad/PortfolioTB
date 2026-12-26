import type { TechId } from './techs'

export interface Project {
  id: string
  titulo: string
  tipo: string
  resumen: string
  descripcion: string
  techs: TechId[]
  enlace?: string // sin enlace si el código no es público
  textoEnlace?: string
  problema: string
  solucion: string
  resultado?: string
  demo?: string
  textoDemo?: string // texto del botón cuando la web es el enlace principal (sin código público)
  imagen?: string // ruta dentro de public/, sin barra inicial
  alt?: string
  video?: string // ruta dentro de public/ (mp4); sin vídeo se enseña la captura
  destacado?: boolean // se muestra grande y al principio
  lema?: string // frase corta bajo el título de los destacados
}

export const projects: Project[] = [
  {
    id: 'loopstock',
    titulo: 'LOOPSTOCK',
    tipo: 'Inventario fullstack · en pareja',
    resumen:
      'Inventario para una tienda de equipos DJ: productos, proveedores, movimientos de stock, importación CSV y estadísticas. API con JWT y roles, desplegada en Render.',
    descripcion:
      'Aplicación web cliente-servidor para gestionar el inventario de una tienda de equipos DJ y producción musical, desarrollada en pareja.',
    techs: ['nodejs', 'express', 'mongodb', 'javascript', 'swagger', 'git'],
    enlace: 'https://github.com/aliciaperez01/LOOPSTOCK',
    textoEnlace: 'Ver LOOPSTOCK en GitHub',
    demo: 'https://loopstock-school.onrender.com/pages/login.html',
    imagen: 'img/proyectos/loopstock.webp',
    alt: 'Panel de LOOPSTOCK con el total de productos, el stock bajo y una tabla de existencias',
    problema:
      'Una tienda de equipos DJ necesitaba saber qué tiene en stock, qué se está agotando y a qué proveedor reponerlo, con permisos distintos para el administrador y para los empleados.',
    solucion:
      'API REST con Node.js, Express y MongoDB, y un frontend en JavaScript sin frameworks. Mi parte: autenticación con JWT, roles y permisos, gestión de usuarios y proveedores, importación de productos por CSV, analítica del inventario, documentación Swagger, CORS y despliegue en Render. La revisión cruzada de pull requests y las pruebas con ambos roles las hicimos juntas.',
  },
  {
    id: 'ipuente',
    titulo: 'iPuente',
    destacado: true,
    lema: 'Planos interactivos y un edificio 3D para reservar salas por horas.',
    tipo: 'Plataforma web · equipo',
    resumen:
      'Portal donde las empresas publican sus oficinas y los clientes alquilan salas por horas. La empresa sube el plano de cada planta, dibuja las salas encima y se genera el mapa interactivo y un edificio 3D.',
    descripcion:
      'Portal para publicar oficinas como mapas interactivos y alquilar salas por horas, desarrollado en equipo.',
    techs: ['react', 'vite', 'nodejs', 'express', 'firebase', 'threejs', 'git'],
    enlace:
      'https://github.com/TheBridge-FullStackDeveloper/AprenTIC_FullStack_Web_Sevilla_P2_Grupo2',
    textoEnlace: 'Ver iPuente en GitHub',
    demo: 'https://ipuente.vercel.app/',
    imagen: 'img/proyectos/ipuente.webp',
    alt: 'Portada de iPuente: «Mira qué sala está libre en el plano y resérvala por horas», con el edificio 3D y sus salas libres y ocupadas',
    problema:
      'Quien quiere alquilar una sala lo hace a ciegas: no sabe cómo es, si cabe su gente ni si está libre. Y las empresas gestionan sus reservas a mano, con solapes y huecos perdidos.',
    solucion:
      'La empresa convierte su plano en un mapa interactivo en minutos y el cliente recorre edificio, planta y sala antes de reservar por fecha y franja horaria. React y Vite en el cliente, Three.js para el edificio 3D, Firebase para la autenticación y Express en el servidor.',
  },
  {
    id: 'ikiru',
    titulo: 'Ikiru',
    destacado: true,
    lema: 'Agentes de IA que idean, guionizan y revisan cada publicación antes de salir.',
    tipo: 'Sistema de agentes de IA',
    resumen:
      'Un equipo de agentes de IA que lleva el Instagram de un restaurante: ideas, calendario, guion de los reels, revisión de los datos y puntuación de cada pieza antes de publicarla, con un panel para ver cómo trabajan.',
    descripcion:
      'Sistema de agentes con Claude Code que planifica y revisa el contenido de Instagram de un restaurante, con un único objetivo: traer gente al local.',
    techs: ['claudecode', 'react', 'typescript', 'remotion', 'git'],
    demo: 'https://tabernaikiru.netlify.app/',
    textoDemo: 'Ver la web de Ikiru',
    imagen: 'img/proyectos/ikiru.webp',
    alt: 'Web de la Taberna Ikiru: «Pequeños, pero con carácter», con un mini bocata de cerdo asado y el botón Reservar',
    problema:
      'Un restaurante necesita publicar con constancia y con datos correctos, pero nadie tiene tiempo de pensar ganchos, guiones y calendario cada semana, ni de comprobar que el precio o el plato publicado son los de la carta.',
    solucion:
      'Un orquestador reparte el trabajo entre agentes especializados (estratega, productor, revisor, analista…) que se pasan mensajes compactos. Ninguna pieza sale sin guion, sin contrastar los datos con la ficha del local y sin nota del 1 al 10. Los cambios de plan se registran el mismo día los vídeos se montan con Remotion y otro grupo de agentes (referentes, análisis, diseño, maqueta, QA y revisión) trabaja la web de la taberna. El código es de un proyecto con cliente, por eso no tiene enlace público.',
  },
  {
    id: 'cleanops',
    titulo: 'CleanOps',
    tipo: 'PWA fullstack',
    resumen:
      'App para empresas de limpieza: fichaje geolocalizado, horarios y aviso del material que falta. La gerencia controla la asistencia y compara proveedores.',
    descripcion:
      'PWA fullstack para la gestión de servicios de limpieza, desarrollada en solitario.',
    techs: ['react', 'typescript', 'vite', 'tailwind', 'supabase', 'postgresql', 'git'],
    enlace: 'https://github.com/coralormad/CleanOps',
    textoEnlace: 'Ver CleanOps en GitHub',
    imagen: 'img/proyectos/cleanops.webp',
    alt:
      'App de CleanOps con el botón de fichar entrada y la gráfica de fichajes cumplidos y ausentes de la semana',
    problema:
      'Las empresas de limpieza que atienden varias localidades no pueden saber con fiabilidad si sus trabajadoras han acudido al puesto, a qué hora han llegado ni si el trabajo está bien hecho. Además, el cliente necesitaba controlar el material que falta en cada centro y organizar la compra a sus proveedores.',
    solucion:
      'PWA con fichaje de entrada y salida geolocalizado; sin conexión, la trabajadora verifica su presencia con una foto en el puesto. Cada edificio o casa define fotos en puntos clave para comprobar la limpieza. Las limpiadoras consultan su horario semanal o mensual con enlace a Google Maps y declaran los productos que faltan. La gerencia ve un panel con la gráfica de fichajes cumplidos y ausentes, recopila el material por lugar y compara precios entre proveedores para optimizar la compra semanal.',
  },
  {
    id: '2tattoo',
    titulo: '2Tattoo',
    tipo: 'Proyecto de fin de grado',
    resumen:
      'Web para que un tatuador exponga sus flashes y organice su agenda. El cliente elige un diseño, consulta las fechas libres y lo reserva como cita.',
    descripcion:
      'Proyecto de fin de grado dedicado a la exposición y gestión de flashes de tatuajes. Organiza las citas con el tatuador para facilitar la agilización de su agenda.',
    techs: ['php', 'javascript', 'git'],
    enlace: 'https://github.com/coralormad/2tattoo',
    textoEnlace: 'Ver en GitHub',
    imagen: 'img/proyectos/2tattoo.webp',
    alt:
      'Web de 2Tattoo con la cuadrícula de flashes, el calendario de fechas libres y el botón de reservar cita',
    problema:
      'El tatuador necesitaba un espacio propio donde organizar sus citas y exponer sus flashes en un mismo lugar.',
    solucion:
      'Aplicación web donde el cliente explora los flashes del tatuador, elige uno y lo reserva como cita. Al reservar, consulta las fechas disponibles del tatuador y puede contactar con él o ella directamente.',
  },
  {
    id: 'novenobe',
    titulo: 'NoveNoBé',
    destacado: true,
    lema: 'Un buscador de cine con mapa de producción, gráficas y carrusel 3D.',
    tipo: 'SPA · JavaScript vanilla',
    resumen:
      'SPA de cine alrededor de una idea: ver o no ver. Busca en TheMovieDB, sitúa en un mapa los países de producción y filtra un carrusel 3D con un anillo de géneros.',
    descripcion:
      'SPA de cine con datos de TheMovieDB construida alrededor de una idea: ver / no ver.',
    techs: ['javascript', 'tmdb', 'leaflet', 'chartjs', 'git'],
    enlace: 'https://github.com/coralormad/NoveNoBe',
    textoEnlace: 'Ver NoveNoBé en GitHub',
    demo: 'https://coralormad.github.io/NoveNoBe/',
    imagen: 'img/proyectos/novenobe.webp',
    alt: 'Vista Películas de NoveNoBé: anillo de géneros y carrusel 3D de carteles',
    problema:
      'El proyecto integrador de JavaScript avanzado pedía una SPA que buscara películas en TheMovieDB, mostrara en un mapa dónde se produjeron y analizara sus géneros con gráficas.',
    solucion:
      'JavaScript vanilla con módulos ES6 y clases: búsqueda con debounce y AbortController, mapa Leaflet de países de producción y un anillo de Chart.js que filtra un carrusel 3D. Añade un recomendador propio, Mi lista en localStorage y tema claro/oscuro.',
  },
  {
    id: 'reservas-api',
    titulo: 'Reservas API',
    tipo: 'API REST · PHP 8.3',
    resumen:
      'API REST en PHP nativo para reservas de alojamiento, con interfaz en JavaScript. Cada cambio de estado se guarda con su historial en una transacción, con tests.',
    descripcion:
      'API REST de reservas de alojamiento desarrollada como prueba técnica para un proceso de selección.',
    techs: ['php', 'javascript', 'git'],
    enlace: 'https://github.com/coralormad/pruebatecnicaMP',
    textoEnlace: 'Ver Reservas API en GitHub',
    imagen: 'img/proyectos/reservas-api.webp',
    alt:
      'Reservas API: peticiones con sus códigos 201, 409 y 422 junto al listado de reservas por estado',
    problema:
      'Gestionar reservas de alojamiento con estados (pendiente, confirmada, cancelada) sin perder la coherencia de los datos: ni reservas sin historial, ni cambios de estado imposibles, ni conflictos entre dos peticiones a la vez.',
    solucion:
      'Arquitectura por capas (controlador, validador, servicio y repositorio) sin framework. Máquina de estados que responde 409 a las transiciones no permitidas, transacciones con rollback y bloqueo de fila (SELECT … FOR UPDATE) probados con un test de dos procesos. Validación estricta con errores 422 por campo, consultas preparadas, CSP y escape en Twig y JavaScript.',
  },
]