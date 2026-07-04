import { Injectable, signal, computed } from '@angular/core';
import { Lit, Episode } from '../models';
import { LITS_MOCK } from '../data/adt.data';
import { EPISODES_MOCK } from '../data/adt.data';

@Injectable({ providedIn: 'root' })
export class AdtService {
  private readonly _lits = signal<Lit[]>(LITS_MOCK);
  private readonly _episodes = signal<Episode[]>(EPISODES_MOCK);

  readonly lits = this._lits.asReadonly();
  readonly episodes = this._episodes.asReadonly();

  readonly totalLits = computed(() => this._lits().length);
  readonly litsOccupes = computed(() => this._lits().filter(l => l.occupe).length);
  readonly litsDisponibles = computed(() => this._lits().filter(l => !l.occupe).length);
  readonly tauxOccupation = computed(() => {
    const total = this.totalLits();
    return total === 0 ? 0 : Math.round((this.litsOccupes() / total) * 100);
  });

  readonly servicesAvecLits = computed(() => {
    const services = new Map<string, { total: number; occupes: number }>();
    for (const lit of this._lits()) {
      const entry = services.get(lit.service) ?? { total: 0, occupes: 0 };
      entry.total++;
      if (lit.occupe) entry.occupes++;
      services.set(lit.service, entry);
    }
    return Array.from(services.entries()).map(([service, data]) => ({ service, ...data }));
  });

  readonly episodesEnCours = computed(() => this._episodes().filter(e => e.enCours));

  getEpisodesByPatient(patientId: string): Episode[] {
    return this._episodes()
      .filter(e => e.patientId === patientId)
      .sort((a, b) => new Date(b.dateAdmission).getTime() - new Date(a.dateAdmission).getTime());
  }

  getLitByPatient(patientId: string): Lit | undefined {
    return this._lits().find(l => l.patientId === patientId);
  }

  getEpisodeEnCours(patientId: string): Episode | undefined {
    return this._episodes().find(e => e.patientId === patientId && e.enCours);
  }

  admettre(episode: Episode): void {
    this._episodes.update(list => [episode, ...list]);
    if (episode.litId) {
      this._lits.update(list => list.map(l =>
        l.id === episode.litId ? { ...l, occupe: true, patientId: episode.patientId } : l
      ));
    }
  }

  sortirPatient(episodeId: string, motifSortie: Episode['motifSortie']): void {
    const episode = this._episodes().find(e => e.id === episodeId);
    if (!episode) return;
    this._episodes.update(list => list.map(e =>
      e.id === episodeId ? { ...e, enCours: false, dateSortie: new Date().toISOString(), motifSortie } : e
    ));
    if (episode.litId) {
      this._lits.update(list => list.map(l =>
        l.id === episode.litId ? { ...l, occupe: false, patientId: undefined } : l
      ));
    }
  }

  transfererLit(episodeId: string, nouveauLitId: string): void {
    const episode = this._episodes().find(e => e.id === episodeId);
    if (!episode) return;
    const ancienLitId = episode.litId;
    this._episodes.update(list => list.map(e =>
      e.id === episodeId ? { ...e, litId: nouveauLitId } : e
    ));
    this._lits.update(list => list.map(l => {
      if (l.id === ancienLitId) return { ...l, occupe: false, patientId: undefined };
      if (l.id === nouveauLitId) return { ...l, occupe: true, patientId: episode.patientId };
      return l;
    }));
  }
}
