import dice from '../assets/between/dice.mp4';
import dicePoster from '../assets/between/dice.jpg';
import night from '../assets/between/night.mp4';
import nightPoster from '../assets/between/night.jpg';
import ruleta from '../assets/between/ruleta.png';
import limites from '../assets/between/limites.png';
import pregunta from '../assets/between/pregunta.png';
import misiones from '../assets/between/misiones.png';
import boveda from '../assets/between/boveda.png';

export interface ProjectVideo {
  src: string;
  poster: string;
}

export interface ProjectMedia {
  videos: ProjectVideo[];
  gallery: string[];
  /** Shape of the captures: phone (9:16, default) or desktop (16:10). */
  layout?: 'phone' | 'desktop';
}

/**
 * Real captures of the app with the demo couple. Captions live in the
 * translations (`mediaCaptions`), ordered: videos first, then gallery.
 */
export const betweenMedia: ProjectMedia = {
  videos: [
    { src: dice, poster: dicePoster },
    { src: night, poster: nightPoster },
  ],
  gallery: [ruleta, limites, pregunta, misiones, boveda],
};
