import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { RadioButtonModule } from 'primeng/radiobutton';
import { TextareaModule } from 'primeng/textarea';
import { DatePickerModule } from 'primeng/datepicker';
import { DividerModule } from 'primeng/divider';
import { MessageModule } from 'primeng/message';

import { PatientService } from '../../../core/services/patient.service';
import { AdtService } from '../../../core/services/adt.service';
import { Patient, Episode, Lit, TypeEpisode } from '../../../core/models';
import { Tag } from "primeng/tag";

@Component({
  selector: 'app-adt-admission',
  standalone: true,
  imports: [RouterLink, FormsModule, CardModule, ButtonModule, InputTextModule,
    SelectModule, RadioButtonModule, TextareaModule, DatePickerModule, DividerModule, MessageModule, Tag],
  templateUrl: './adt-admission.html',
  styleUrl: './adt-admission.scss'
})
export class AdtAdmission {
  private readonly patientService = inject(PatientService);
  private readonly adtService = inject(AdtService);
  private readonly router = inject(Router);

  // Recherche patient existant
  readonly searchTerm = signal('');
  readonly patientsTrouves = signal<Patient[]>([]);
  readonly patientSelectionne = signal<Patient | null>(null);

  // Formulaire nouveau patient
  readonly modeCreation = signal(false);
  readonly nouveauPatient = signal<Partial<Patient>>({
    sexe: 'M',
    allergies: [],
    empreinteEnregistree: false,
    statut: 'Ambulatoire'
  });

  // Formulaire épisode
  readonly episode = signal<Partial<Episode>>({
    type: 'Consultation externe',
    service: 'Médecine Générale'
  });

  readonly etape = signal<1 | 2 | 3>(1);
  readonly submitted = signal(false);

  readonly servicesOptions = [
    { label: 'Médecine Générale', value: 'Médecine Générale' },
    { label: 'Médecine Interne', value: 'Médecine Interne' },
    { label: 'Pédiatrie', value: 'Pédiatrie' },
    { label: 'Chirurgie', value: 'Chirurgie' },
    { label: 'Maternité', value: 'Maternité' },
    { label: 'Gynécologie', value: 'Gynécologie' },
    { label: 'Urgences', value: 'Urgences' },
    { label: 'Ophtalmologie', value: 'Ophtalmologie' },
  ];

  readonly medecinOptions = [
    { label: 'Dr. Kasereka Mumbere', value: 'Dr. Kasereka Mumbere' },
    { label: 'Dr. Aline Bahizire', value: 'Dr. Aline Bahizire' },
    { label: 'Dr. Espoir Ndjoli', value: 'Dr. Espoir Ndjoli' },
    { label: 'Dr. Bertin Lukoo', value: 'Dr. Bertin Lukoo' },
    { label: 'Dr. Patrick Mirindi', value: 'Dr. Patrick Mirindi' },
  ];

  readonly litsDisponibles = signal<Lit[]>(
    this.adtService.lits().filter(l => !l.occupe)
  );

  readonly litsOptions = this.litsDisponibles().map(l => ({
    label: `${l.numero} — ${l.salle} (${l.service})`,
    value: l.id
  }));

  readonly episodeTypes: TypeEpisode[] = ['Consultation externe', 'Hospitalisation', 'Urgence'];

  rechercherPatient(): void {
    const terme = this.searchTerm();
    if (terme.length < 2) { this.patientsTrouves.set([]); return; }
    this.patientsTrouves.set(this.patientService.search(terme));
  }

  selectionnerPatient(p: Patient): void {
    this.patientSelectionne.set(p);
    this.patientsTrouves.set([]);
    this.searchTerm.set('');
    this.etape.set(2);
  }

  nomComplet(p: Patient): string {
    return this.patientService.nomComplet(p);
  }

  age(p: Patient): number {
    return this.patientService.calculerAge(p.dateNaissance);
  }

  activerCreation(): void {
    this.modeCreation.set(true);
    this.patientSelectionne.set(null);
    this.etape.set(2);
  }

  passerEtape3(): void {
    this.etape.set(3);
  }

  confirmerAdmission(): void {
    this.submitted.set(true);
    let patient = this.patientSelectionne();

    if (!patient && this.modeCreation()) {
      const np = this.nouveauPatient();
      if (!np.nom || !np.prenom || !np.dateNaissance) return;
      const newId = 'p' + Date.now();
      patient = {
        id: newId,
        numeroDossier: `HGU-2026-${String(Math.floor(Math.random() * 90000) + 10000)}`,
        nom: np.nom!, postnom: np.postnom ?? '', prenom: np.prenom!,
        sexe: np.sexe ?? 'M', dateNaissance: np.dateNaissance!,
        lieuNaissance: np.lieuNaissance ?? '', adresse: np.adresse ?? '',
        commune: np.commune ?? '', ville: np.ville ?? 'Uvira',
        telephone: np.telephone ?? '', allergies: [],
        empreinteEnregistree: false, statut: 'Ambulatoire',
        dateCreation: new Date().toISOString(),
        assurance: { type: 'Aucune' }
      };
      this.patientService.create(patient);
    }

    if (!patient) return;

    const ep = this.episode();
    const newEpisode: Episode = {
      id: 'e' + Date.now(),
      patientId: patient.id,
      type: ep.type ?? 'Consultation externe',
      service: ep.service ?? 'Médecine Générale',
      litId: ep.litId,
      dateAdmission: new Date().toISOString(),
      medecinReferent: ep.medecinReferent ?? '',
      motifAdmission: ep.motifAdmission ?? '',
      enCours: true
    };
    this.adtService.admettre(newEpisode);
    this.router.navigate(['/adt', patient.id]);
  }
}
