export interface Paso {
  titulo: string
  texto: string
}

export interface Solucion {
  titulo: string
  texto: string
  techs: string
}

/** Cómo trabajo: de la conversación inicial a un sistema que se mantiene solo. */
export const pasos: Paso[] = [
  {
    titulo: 'Escucho tu negocio',
    texto:
      'Antes de escribir código quiero entender cómo trabajas hoy: qué haces a mano, dónde se pierde tiempo y qué datos manejas. La mejor solución nace de tu problema, no de una plantilla.',
  },
  {
    titulo: 'Diseño los datos y los permisos',
    texto:
      'Modelo la base de datos y decido quién puede ver y hacer qué. Es la parte menos visible y la que más pesa cuando el negocio crece.',
  },
  {
    titulo: 'Construyo por entregas cortas',
    texto:
      'API, interfaz y automatizaciones en iteraciones pequeñas que puedes probar. Con TypeScript y documentación de la API para que nada dependa de mi memoria.',
  },
  {
    titulo: 'Entrego y acompaño',
    texto:
      'Despliegue, revisión de seguridad y explicación clara de cómo funciona todo, para que puedas mantenerlo o seguir evolucionándolo conmigo.',
  },
]

/** Qué puedo hacer por un negocio, sin importar el sector. */
export const soluciones: Solucion[] = [
  {
    titulo: 'Aplicaciones y paneles a medida',
    texto:
      'Gestión de clientes, reservas, inventario o pedidos adaptada a tu forma de trabajar, con acceso por roles.',
    techs: 'React · Node.js · PostgreSQL',
  },
  {
    titulo: 'APIs y backend sólido',
    texto:
      'Servicios bien estructurados, documentados con Swagger y listos para conectar con otras herramientas.',
    techs: 'Express · TypeScript · Supabase',
  },
  {
    titulo: 'Automatización de procesos',
    texto:
      'Flujos que sustituyen tareas repetitivas y conectan tus sistemas. Me estoy formando en el ecosistema de Microsoft.',
    techs: 'Power Platform · Dynamics 365 · Azure',
  },
  {
    titulo: 'Webs con presencia propia',
    texto:
      'Sitios rápidos, accesibles y con detalles interactivos o 3D y vídeo cuando aportan algo al mensaje.',
    techs: 'Vite · Three.js · Remotion',
  },
]
