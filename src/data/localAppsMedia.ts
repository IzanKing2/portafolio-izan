import cumbreInicio from '../assets/projects/cumbre-inicio.png';
import cumbreRutas from '../assets/projects/cumbre-rutas.png';
import cumbrePlan from '../assets/projects/cumbre-plan.png';
import bitacoraHoy from '../assets/projects/bitacora-hoy.png';
import bitacoraTablero from '../assets/projects/bitacora-tablero.png';
import bitacoraCalendario from '../assets/projects/bitacora-calendario.png';
import type { ProjectMedia } from './betweenMedia';

/** Captures of both apps in demo mode: every figure and task shown is made up. */
export const cumbreMedia: ProjectMedia = {
  videos: [],
  gallery: [cumbreInicio, cumbreRutas, cumbrePlan],
  layout: 'desktop',
};

export const bitacoraMedia: ProjectMedia = {
  videos: [],
  gallery: [bitacoraHoy, bitacoraTablero, bitacoraCalendario],
  layout: 'desktop',
};
