export type Punto = [x: number, y: number]

export type Constelacion = {
  nombre: string
  /** Capa del fondo en la que vive: 0 (lejana) a 2 (cercana) */
  capa: 0 | 1 | 2
  escala: number
  /** Centro como fracción de la pantalla; sin `movil` no se dibuja en pantallas estrechas */
  escritorio: Punto
  movil?: Punto
  /** Coordenadas relativas al centro, entre -0.5 y 0.5 */
  estrellas: Punto[]
  /** Pares de índices de `estrellas` */
  lineas: [number, number][]
}

export const constelaciones: Constelacion[] = [
  {
    nombre: 'Osa Mayor',
    capa: 2,
    escala: 1.15,
    escritorio: [0.13, 0.22],
    movil: [0.3, 0.16],
    estrellas: [[-0.5, 0.02], [-0.28, -0.14], [-0.12, -0.1], [0.06, -0.04], [0.1, 0.16], [0.42, 0.18], [0.46, -0.08]],
    lineas: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
  },
  {
    nombre: 'Orión',
    capa: 1,
    escala: 1.1,
    escritorio: [0.88, 0.3],
    movil: [0.76, 0.4],
    estrellas: [[-0.25, -0.4], [0.2, -0.36], [-0.08, 0.04], [0, 0], [0.08, -0.04], [-0.18, 0.42], [0.28, 0.4]],
    lineas: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]],
  },
  {
    nombre: 'Casiopea',
    capa: 0,
    escala: 0.8,
    escritorio: [0.52, 0.12],
    movil: [0.26, 0.62],
    estrellas: [[-0.5, -0.12], [-0.25, 0.12], [0, -0.05], [0.22, 0.2], [0.45, -0.15]],
    lineas: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    nombre: 'Cisne',
    capa: 2,
    escala: 1,
    escritorio: [0.82, 0.8],
    movil: [0.72, 0.86],
    estrellas: [[-0.35, -0.35], [-0.15, -0.12], [0.12, 0.15], [0.4, 0.42], [0.12, -0.35], [-0.32, 0.15], [-0.45, 0.32]],
    lineas: [[0, 1], [1, 2], [2, 3], [1, 4], [1, 5], [5, 6]],
  },
  {
    nombre: 'Leo',
    capa: 1,
    escala: 1.1,
    escritorio: [0.14, 0.74],
    estrellas: [[0.3, 0.25], [0.28, 0.06], [0.2, -0.06], [0.22, -0.2], [0.36, -0.28], [0.46, -0.2], [-0.25, -0.08], [-0.5, 0.1], [-0.24, 0.12]],
    lineas: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7], [7, 8], [8, 0], [6, 8]],
  },
  {
    nombre: 'Lira',
    capa: 0,
    escala: 0.75,
    escritorio: [0.48, 0.88],
    estrellas: [[0.12, -0.38], [0.02, -0.16], [-0.16, -0.1], [-0.1, 0.32], [0.08, 0.28]],
    lineas: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]],
  },
]
