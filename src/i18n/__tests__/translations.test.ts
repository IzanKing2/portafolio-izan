import { describe, it, expect } from 'vitest';
import es from '../locales/es/common.json';
import en from '../locales/en/common.json';
import { projectsBase, projectsI18n } from '../../data/projects';
import { experienceBase, experienceI18n } from '../../data/experience';
import { methodStepsBase, methodStepsI18n } from '../../data/method';
import { projectDetailsBase, projectDetailsI18n } from '../../data/projectDetails';
import { betweenStoryBase, betweenStoryI18n } from '../../data/betweenStory';
import { evolutionBase, evolutionI18n } from '../../data/evolution';
import { statsBase, statsI18n, techGroupsBase, techGroupsI18n } from '../../data/technologies';

describe('UI translation parity (common.json)', () => {
  it('has the same keys in es and en', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
  });

  it('has no empty translation values', () => {
    for (const [key, value] of [...Object.entries(es), ...Object.entries(en)]) {
      expect(value, `translation for "${key}" should not be empty`).not.toBe('');
    }
  });
});

describe('data translation parity', () => {
  function expectSameIds(base: Record<string, unknown>, i18n: Record<string, Record<string, unknown>>, name: string) {
    const baseIds = Object.keys(base).sort();
    for (const locale of Object.keys(i18n)) {
      expect(Object.keys(i18n[locale]).sort(), `${name}.${locale} ids should match base ids`).toEqual(baseIds);
    }
  }

  it('projects: base and every locale share the same ids', () => {
    expectSameIds(projectsBase, projectsI18n, 'projects');
  });

  it('experience: base and every locale share the same ids', () => {
    expectSameIds(experienceBase, experienceI18n, 'experience');
  });

  it('method steps: base and every locale share the same ids', () => {
    expectSameIds(methodStepsBase, methodStepsI18n, 'methodSteps');
  });

  it('Between story: base and every locale share the same ids', () => {
    expectSameIds(betweenStoryBase, betweenStoryI18n, 'betweenStory');
  });

  it('evolution: same ids and same number of changes in every locale', () => {
    expectSameIds(evolutionBase, evolutionI18n, 'evolution');
    for (const id of Object.keys(evolutionBase) as (keyof typeof evolutionBase)[]) {
      expect(evolutionI18n.en[id].cambios.length, id + ' changes').toBe(evolutionI18n.es[id].cambios.length);
    }
  });

  it('stats: base and every locale share the same ids', () => {
    expectSameIds(statsBase, statsI18n, 'stats');
  });

  it('tech groups: base and every locale share the same ids', () => {
    expectSameIds(techGroupsBase, techGroupsI18n, 'techGroups');
  });

  it('project details: base and every locale share the same ids', () => {
    expectSameIds(projectDetailsBase, projectDetailsI18n, 'projectDetails');
  });

  it('project details: every locale has the same number of decisions and metrics per project', () => {
    for (const id of Object.keys(projectDetailsBase) as (keyof typeof projectDetailsBase)[]) {
      expect(projectDetailsI18n.en[id].decisiones.length, id + ' decisions').toBe(projectDetailsI18n.es[id].decisiones.length);
      expect(projectDetailsI18n.en[id].metricas.length, id + ' metrics').toBe(projectDetailsI18n.es[id].metricas.length);
      expect(projectDetailsI18n.en[id].calidad.length, id + ' quality').toBe(projectDetailsI18n.es[id].calidad.length);
      expect(projectDetailsI18n.en[id].mediaCaptions?.length, id + ' captions').toBe(projectDetailsI18n.es[id].mediaCaptions?.length);
      const media = projectDetailsBase[id].media;
      if (media) expect(projectDetailsI18n.es[id].mediaCaptions?.length, id + ' captions vs media').toBe(media.videos.length + media.gallery.length);
    }
  });
});
