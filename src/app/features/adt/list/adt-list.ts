import { Component, inject, signal, computed, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { SelectModule } from 'primeng/select';
import { CardModule } from 'primeng/card';
import { TooltipModule } from 'primeng/tooltip';
import { AvatarModule } from 'primeng/avatar';

import { PatientService } from '../../../core/services/patient.service';
import { AdtService } from '../../../core/services/adt.service';
import { Patient, StatutPatient } from '../../../core/models';

@Component({
  selector: 'app-adt-list',
  standalone: true,
  imports: [RouterLink, FormsModule, TableModule, InputTextModule, ButtonModule, TagModule, SelectModule, CardModule, TooltipModule, AvatarModule],
  templateUrl: './adt-list.html',
  styleUrl: './adt-list.scss'
})
export class AdtList {
  private readonly patientService = inject(PatientService);
  private readonly adtService = inject(AdtService);

  readonly searchTerm = signal('');
  readonly filtreStatut = signal<StatutPatient | ''>('');

  readonly statutOptions = [
    { label: 'Tous les statuts', value: '' },
    { label: 'Hospitalisé', value: 'Hospitalisé' },
    { label: 'Ambulatoire', value: 'Ambulatoire' },
    { label: 'Sorti', value: 'Sorti' },
    { label: 'Décédé', value: 'Décédé' },
    { label: 'Transféré', value: 'Transféré' },
  ];

  readonly patientsFiltres = computed(() => {
    let list = this.searchTerm()
      ? this.patientService.search(this.searchTerm())
      : this.patientService.patients();
    if (this.filtreStatut()) {
      list = list.filter(p => p.statut === this.filtreStatut());
    }
    return list;
  });

  readonly totalPatients = this.patientService.totalPatients;
  readonly patientsHospitalises = this.patientService.patientsHospitalises;
  readonly tauxOccupation = this.adtService.tauxOccupation;
  readonly litsDisponibles = this.adtService.litsDisponibles;

  nomComplet(p: Patient): string {
    return this.patientService.nomComplet(p);
  }

  age(p: Patient): number {
    return this.patientService.calculerAge(p.dateNaissance);
  }

  initiales(p: Patient): string {
    return `${p.nom.charAt(0)}${p.prenom.charAt(0)}`.toUpperCase();
  }

  statutSeverity(statut: StatutPatient): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    const map: Record<StatutPatient, 'success' | 'info' | 'warn' | 'danger' | 'secondary'> = {
      'Hospitalisé': 'info',
      'Ambulatoire': 'success',
      'Sorti': 'secondary',
      'Décédé': 'danger',
      'Transféré': 'warn'
    };
    return map[statut];
  }

  resetFiltres(): void {
    this.searchTerm.set('');
    this.filtreStatut.set('');
  }
}
