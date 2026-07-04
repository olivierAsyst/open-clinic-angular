import { Injectable, signal, computed } from '@angular/core';
import { Consultation, AntecedentMedical, ResultatLabo } from '../models';
import { CONSULTATIONS_MOCK, ANTECEDENTS_MOCK, RESULTATS_LABO_MOCK } from '../data/dossier-clinique.data';

@Injectable({ providedIn: 'root' })
export class DossierCliniqueService {
  private readonly _consultations = signal<Consultation[]>(CONSULTATIONS_MOCK);
  private readonly _antecedents = signal<AntecedentMedical[]>(ANTECEDENTS_MOCK);
  private readonly _resultatsLabo = signal<ResultatLabo[]>(RESULTATS_LABO_MOCK);

  readonly consultations = this._consultations.asReadonly();
  readonly antecedents = this._antecedents.asReadonly();
  readonly resultatsLabo = this._resultatsLabo.asReadonly();

  readonly totalConsultations = computed(() => this._consultations().length);
  readonly resultatsCritiques = computed(() => this._resultatsLabo().filter(r => r.statut === 'Critique').length);
  readonly examensEnCours = computed(() => this._resultatsLabo().filter(r => r.statut === 'En cours').length);

  getConsultationsByPatient(patientId: string): Consultation[] {
    return this._consultations()
      .filter(c => c.patientId === patientId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  getConsultationById(id: string): Consultation | undefined {
    return this._consultations().find(c => c.id === id);
  }

  getAntecedentsByPatient(patientId: string): AntecedentMedical[] {
    return this._antecedents().filter(a => a.patientId === patientId);
  }

  getAllergiesActives(patientId: string): AntecedentMedical[] {
    return this._antecedents().filter(a => a.patientId === patientId && a.type === 'Allergie');
  }

  getResultatsLaboByPatient(patientId: string): ResultatLabo[] {
    return this._resultatsLabo()
      .filter(r => r.patientId === patientId)
      .sort((a, b) => new Date(b.dateDemande).getTime() - new Date(a.dateDemande).getTime());
  }

  getResultatsLaboByConsultation(consultationId: string): ResultatLabo[] {
    return this._resultatsLabo().filter(r => r.consultationId === consultationId);
  }

  ajouterConsultation(consultation: Consultation): void {
    this._consultations.update(list => [consultation, ...list]);
  }

  validerConsultation(id: string): void {
    this._consultations.update(list => list.map(c =>
      c.id === id ? { ...c, statut: 'Validée' as const } : c
    ));
  }
}
