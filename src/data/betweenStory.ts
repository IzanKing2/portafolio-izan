import type { Locale } from '../i18n/config';
import { mergeLocalized } from '../i18n/utils';
import ruleta from '../assets/between/ruleta.png';
import limites from '../assets/between/limites.png';
import misiones from '../assets/between/misiones.png';
import boveda from '../assets/between/boveda.png';

export type StoryStepId = 'roulette' | 'limits' | 'missions' | 'vault';

interface StoryStepBase {
  image: string;
}

interface StoryStepTranslations {
  titulo: string;
  texto: string;
  /** Alternative text of the capture. */
  alt: string;
}

export interface StoryStep extends StoryStepBase, StoryStepTranslations {
  id: StoryStepId;
}

/** Steps of the scroll-driven Between scene, in display order. */
export const betweenStoryBase: Record<StoryStepId, StoryStepBase> = {
  roulette: { image: ruleta },
  limits: { image: limites },
  missions: { image: misiones },
  vault: { image: boveda },
};

export const betweenStoryI18n: Record<Locale, Record<StoryStepId, StoryStepTranslations>> = {
  en: {
    roulette: {
      titulo: 'Two phones, one roulette',
      texto: 'The spin is decided on the server and both phones see it at once. A duplicate tap cannot corrupt the game.',
      alt: 'Between roulette with its categories and intensity level',
    },
    limits: {
      titulo: 'Consent is a rule, not a notice',
      texto: 'Each person sets private limits. The engine applies them when choosing content and never reveals them to the other.',
      alt: 'Private consent limits screen: yes, maybe or no',
    },
    missions: {
      titulo: 'A reason to come back',
      texto: 'Daily, weekly and secret missions, with streaks and chests computed by scheduled jobs in PostgreSQL.',
      alt: 'Weekly missions screen with the streak and the chest',
    },
    vault: {
      titulo: 'Points that turn into plans',
      texto: 'The Vault turns what you earn into rewards you agree on together, with a shared goal to fill between the two.',
      alt: 'The Vault with redeemable points and a shared goal',
    },
  },
  es: {
    roulette: {
      titulo: 'Dos móviles, una ruleta',
      texto: 'La tirada se decide en el servidor y los dos móviles la ven a la vez. Un toque duplicado no puede corromper la partida.',
      alt: 'Ruleta de Between con sus categorías y el nivel de intensidad',
    },
    limits: {
      titulo: 'El consentimiento es una regla, no un aviso',
      texto: 'Cada persona marca sus límites en privado. El motor los aplica al elegir el contenido y nunca se los revela a la otra.',
      alt: 'Pantalla de límites de consentimiento privados: sí, quizás o no',
    },
    missions: {
      titulo: 'Un motivo para volver',
      texto: 'Misiones diarias, semanales y secretas, con rachas y cofres que calculan tareas programadas en PostgreSQL.',
      alt: 'Pantalla de misiones de la semana con la racha y el cofre',
    },
    vault: {
      titulo: 'Puntos que acaban en planes',
      texto: 'La Bóveda convierte lo ganado en recompensas pactadas entre los dos, con una meta común que llenar.',
      alt: 'La Bóveda con los puntos para canjear y una meta de pareja',
    },
  },
};

export function getBetweenStory(locale: Locale): StoryStep[] {
  return mergeLocalized(betweenStoryBase, betweenStoryI18n, locale);
}
