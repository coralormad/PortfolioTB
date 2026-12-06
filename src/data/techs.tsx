import javascript from '../assets/tecnologias/javascript.svg'
import typescript from '../assets/tecnologias/typescript.svg'
import nodejs from '../assets/tecnologias/nodejs.svg'
import react from '../assets/tecnologias/react.svg'
import vite from '../assets/tecnologias/vite.svg'
import tailwind from '../assets/tecnologias/tailwind.svg'
import postgresql from '../assets/tecnologias/postgresql.svg'
import supabase from '../assets/tecnologias/supabase.svg'
import php from '../assets/tecnologias/php.svg'
import git from '../assets/tecnologias/git.svg'
import azure from '../assets/tecnologias/azure.svg'
import express from '../assets/tecnologias/express.svg'
import mongodb from '../assets/tecnologias/mongodb.svg'
import firebase from '../assets/tecnologias/firebase.svg'
import threejs from '../assets/tecnologias/threejs.svg'
import swagger from '../assets/tecnologias/swagger.svg'
import claude from '../assets/tecnologias/claude.svg'
import remotion from '../assets/tecnologias/remotion.svg'

export type TechId =
  | 'javascript'
  | 'typescript'
  | 'nodejs'
  | 'react'
  | 'vite'
  | 'tailwind'
  | 'postgresql'
  | 'supabase'
  | 'php'
  | 'git'
  | 'azure'
  | 'tmdb'
  | 'leaflet'
  | 'chartjs'
  | 'dynamics365'
  | 'powerplatform'
  | 'express'
  | 'mongodb'
  | 'firebase'
  | 'threejs'
  | 'swagger'
  | 'claudecode'
  | 'remotion'

export interface Tech {
  nombre: string
  icono?: string
}

export const techs: Record<TechId, Tech> = {
  javascript: { nombre: 'JavaScript', icono: javascript },
  typescript: { nombre: 'TypeScript', icono: typescript },
  nodejs: { nombre: 'Node.js', icono: nodejs },
  react: { nombre: 'React', icono: react },
  vite: { nombre: 'Vite', icono: vite },
  tailwind: { nombre: 'Tailwind CSS', icono: tailwind },
  postgresql: { nombre: 'PostgreSQL', icono: postgresql },
  supabase: { nombre: 'Supabase', icono: supabase },
  php: { nombre: 'PHP', icono: php },
  git: { nombre: 'Git', icono: git },
  azure: { nombre: 'Azure', icono: azure },
  tmdb: { nombre: 'TheMovieDB API' },
  leaflet: { nombre: 'Leaflet' },
  chartjs: { nombre: 'Chart.js' },
  dynamics365: { nombre: 'Dynamics 365' },
  powerplatform: { nombre: 'Power Platform' },
  express: { nombre: 'Express', icono: express },
  mongodb: { nombre: 'MongoDB', icono: mongodb },
  firebase: { nombre: 'Firebase', icono: firebase },
  threejs: { nombre: 'Three.js', icono: threejs },
  swagger: { nombre: 'Swagger', icono: swagger },
  claudecode: { nombre: 'Claude Code', icono: claude },
  remotion: { nombre: 'Remotion', icono: remotion },
}

export interface AreaTecnologica {
  titulo: string
  techs: TechId[]
  foco?: boolean
  formacion?: boolean
}

export const areas: AreaTecnologica[] = [
  {
    titulo: 'Backend y datos',
    techs: ['nodejs', 'express', 'postgresql', 'supabase', 'mongodb', 'firebase', 'php'],
    foco: true,
  },
  { titulo: 'Lenguajes', techs: ['typescript', 'javascript'] },
  { titulo: 'Frontend', techs: ['react', 'vite', 'tailwind'] },
  { titulo: 'Visual y datos', techs: ['threejs', 'leaflet', 'chartjs', 'remotion'] },
  { titulo: 'APIs e IA', techs: ['swagger', 'tmdb', 'claudecode'] },
  { titulo: 'Herramientas y nube', techs: ['git', 'azure'] },
  { titulo: 'En formación', techs: ['dynamics365', 'powerplatform'], formacion: true },
]
