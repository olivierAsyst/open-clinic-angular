import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe, SlicePipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { AvatarModule } from 'primeng/avatar';
import { TooltipModule } from 'primeng/tooltip';

import { PatientService } from '../../../core/services/patient.service';
import { DossierCliniqueService } from '../../../core/services/dossier-clinique.service';
import { Patient } from '../../../core/models';

@Component({
  selector: 'app-dossier-list',
  standalone: true,
  imports: [RouterLink, FormsModule, DatePipe, SlicePipe, TableModule, InputTextModule, ButtonModule, TagModule, CardModule, AvatarModule, TooltipModule],
  templateUrl: './dossier-list.html',
  styleUrl: './dossier-list.scss'
})
export class DossierList {
  private readonly patientService = inject(PatientService);
  private readonly dossierService = inject(DossierCliniqueService);

  readonly searchTerm = signal('');

  readonly resultatsCritiques = this.dossierService.resultatsCritiques;
  readonly examensEnCours = this.dossierService.examensEnCours;
  readonly totalConsultations = this.dossierService.totalConsultations;

  readonly patientsAvecDossier = computed(() => {
    const patients = this.searchTerm()
      ? this.patientService.search(this.searchTerm())
      : this.patientService.patients();

    return patients.map(p => {
      const consultations = this.dossierService.getConsultationsByPatient(p.id);
      const resultats = this.dossierService.getResultatsLaboByPatient(p.id);
      const derniere = consultations[0];
      const critiqueCount = resultats.filter(r => r.statut === 'Critique').length;
      return { patient: p, nombreConsultations: consultations.length, derniereConsultation: derniere, critiques: critiqueCount };
    }).filter(item => item.nombreConsultations > 0 || item.patient.statut === 'Hospitalisé');
  });

  nomComplet(p: Patient): string {
    return this.patientService.nomComplet(p);
  }

  initiales(p: Patient): string {
    return `${p.nom.charAt(0)}${p.prenom.charAt(0)}`.toUpperCase();
  }

  age(p: Patient): number {
    return this.patientService.calculerAge(p.dateNaissance);
  }
}
