import { Injectable, signal, computed } from '@angular/core';
import { Patient } from '../models';
import { PATIENTS_MOCK } from '../data/patients.data';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly _patients = signal<Patient[]>(PATIENTS_MOCK);

  readonly patients = this._patients.asReadonly();

  readonly totalPatients = computed(() => this._patients().length);
  readonly patientsHospitalises = computed(() => this._patients().filter(p => p.statut === 'Hospitalisé').length);
  readonly patientsAmbulatoires = computed(() => this._patients().filter(p => p.statut === 'Ambulatoire').length);

  getById(id: string): Patient | undefined {
    return this._patients().find(p => p.id === id);
  }

  search(term: string): Patient[] {
    const t = term.trim().toLowerCase();
    if (!t) return this._patients();
    return this._patients().filter(p =>
      p.nom.toLowerCase().includes(t) ||
      p.postnom.toLowerCase().includes(t) ||
      p.prenom.toLowerCase().includes(t) ||
      p.numeroDossier.toLowerCase().includes(t) ||
      p.telephone.includes(t)
    );
  }

  create(patient: Patient): void {
    this._patients.update(list => [patient, ...list]);
  }

  update(patient: Patient): void {
    this._patients.update(list => list.map(p => p.id === patient.id ? patient : p));
  }

  nomComplet(p: Patient): string {
    return `${p.nom} ${p.postnom} ${p.prenom}`;
  }

  calculerAge(dateNaissance: string): number {
    const naissance = new Date(dateNaissance);
    const aujourdHui = new Date();
    let age = aujourdHui.getFullYear() - naissance.getFullYear();
    const m = aujourdHui.getMonth() - naissance.getMonth();
    if (m < 0 || (m === 0 && aujourdHui.getDate() < naissance.getDate())) {
      age--;
    }
    return age;
  }
}
