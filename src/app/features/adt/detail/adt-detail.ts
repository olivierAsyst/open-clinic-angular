import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { DividerModule } from 'primeng/divider';

import { PatientService } from '../../../core/services/patient.service';
import { AdtService } from '../../../core/services/adt.service';
import { DossierCliniqueService } from '../../../core/services/dossier-clinique.service';
import { FacturationService } from '../../../core/services/facturation.service';
import { Patient, StatutPatient, Episode } from '../../../core/models';

@Component({
  selector: 'app-adt-detail',
  standalone: true,
  imports: [RouterLink, DatePipe, CardModule, TagModule, ButtonModule, AvatarModule, TableModule, TooltipModule, DividerModule],
  templateUrl: './adt-detail.html',
  styleUrl: './adt-detail.scss'
})
export class AdtDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly patientService = inject(PatientService);
  private readonly adtService = inject(AdtService);
  private readonly dossierService = inject(DossierCliniqueService);
  private readonly facturationService = inject(FacturationService);

  readonly patientId = computed(() => this.route.snapshot.paramMap.get('id') ?? '');

  readonly patient = computed(() => this.patientService.getById(this.patientId()));

  readonly initiales = computed(() => {
    const p = this.patient();
    return p ? `${p.nom.charAt(0)}${p.prenom.charAt(0)}`.toUpperCase() : '??';
  });

  readonly age = computed(() => {
    const p = this.patient();
    return p ? this.patientService.calculerAge(p.dateNaissance) : 0;
  });

  readonly nomComplet = computed(() => {
    const p = this.patient();
    return p ? this.patientService.nomComplet(p) : '—';
  });

  readonly episodes = computed(() => this.adtService.getEpisodesByPatient(this.patientId()));
  readonly episodeEnCours = computed(() => this.adtService.getEpisodeEnCours(this.patientId()));
  readonly litActuel = computed(() => {
    const ep = this.episodeEnCours();
    return ep?.litId ? this.adtService.lits().find(l => l.id === ep.litId) : undefined;
  });

  readonly consultations = computed(() => this.dossierService.getConsultationsByPatient(this.patientId()));
  readonly allergies = computed(() => this.dossierService.getAllergiesActives(this.patientId()));
  readonly antecedents = computed(() => this.dossierService.getAntecedentsByPatient(this.patientId()));
  readonly factures = computed(() => this.facturationService.getByPatient(this.patientId()));

  readonly totalDu = computed(() =>
    this.factures().reduce((sum, f) => sum + f.montantRestant, 0)
  );

  statutSeverity(statut: StatutPatient): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    const map: Record<StatutPatient, any> = {
      'Hospitalisé': 'info', 'Ambulatoire': 'success',
      'Sorti': 'secondary', 'Décédé': 'danger', 'Transféré': 'warn'
    };
    return map[statut];
  }

  episodeSeverity(ep: Episode): 'info' | 'warn' | 'danger' | 'secondary' {
    if (ep.enCours) return ep.type === 'Urgence' ? 'danger' : 'info';
    return 'secondary';
  }

  formatMontant(m: number): string {
    return this.facturationService.formatMontant(m);
  }

  dureeEpisode(ep: Episode): string {
    const debut = new Date(ep.dateAdmission);
    const fin = ep.dateSortie ? new Date(ep.dateSortie) : new Date();
    const jours = Math.floor((fin.getTime() - debut.getTime()) / (1000 * 60 * 60 * 24));
    return jours === 0 ? 'Même jour' : `${jours} jour(s)`;
  }
}
