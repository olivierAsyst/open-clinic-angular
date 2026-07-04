import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import { DividerModule } from 'primeng/divider';
import { TooltipModule } from 'primeng/tooltip';

import { PatientService } from '../../../core/services/patient.service';
import { DossierCliniqueService } from '../../../core/services/dossier-clinique.service';
import { FacturationService } from '../../../core/services/facturation.service';
import { Consultation, ResultatLabo } from '../../../core/models';

@Component({
  selector: 'app-dossier-detail',
  standalone: true,
  imports: [RouterLink, DatePipe, CardModule, TagModule, ButtonModule, AvatarModule, TabsModule, TableModule, DividerModule, TooltipModule],
  templateUrl: './dossier-detail.html',
  styleUrl: './dossier-detail.scss'
})
export class DossierDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly patientService = inject(PatientService);
  private readonly dossierService = inject(DossierCliniqueService);
  private readonly facturationService = inject(FacturationService);

  readonly patientId = computed(() => this.route.snapshot.paramMap.get('id') ?? '');
  readonly patient = computed(() => this.patientService.getById(this.patientId()));
  readonly nomComplet = computed(() => { const p = this.patient(); return p ? this.patientService.nomComplet(p) : '—'; });
  readonly initiales = computed(() => { const p = this.patient(); return p ? `${p.nom.charAt(0)}${p.prenom.charAt(0)}`.toUpperCase() : '??'; });
  readonly age = computed(() => { const p = this.patient(); return p ? this.patientService.calculerAge(p.dateNaissance) : 0; });

  readonly consultations = computed(() => this.dossierService.getConsultationsByPatient(this.patientId()));
  readonly antecedents = computed(() => this.dossierService.getAntecedentsByPatient(this.patientId()));
  readonly resultatsLabo = computed(() => this.dossierService.getResultatsLaboByPatient(this.patientId()));
  readonly allergies = computed(() => this.dossierService.getAllergiesActives(this.patientId()));
  readonly factures = computed(() => this.facturationService.getByPatient(this.patientId()));

  statutLaboSeverity(statut: ResultatLabo['statut']): 'danger' | 'warn' | 'success' | 'secondary' {
    const map: Record<string, any> = { 'Critique': 'danger', 'En cours': 'warn', 'Validé': 'success', 'Demandé': 'secondary' };
    return map[statut] ?? 'secondary';
  }

  formatMontant(m: number): string {
    return this.facturationService.formatMontant(m);
  }

  signesVitauxLabel(c: Consultation): string {
    const sv = c.signesVitaux;
    const parts: string[] = [];
    if (sv.poids) parts.push(`Poids: ${sv.poids}kg`);
    if (sv.temperature) parts.push(`T°: ${sv.temperature}°C`);
    if (sv.tensionArterielle) parts.push(`TA: ${sv.tensionArterielle}mmHg`);
    if (sv.frequenceCardiaque) parts.push(`FC: ${sv.frequenceCardiaque}bpm`);
    if (sv.saturationO2) parts.push(`SpO₂: ${sv.saturationO2}%`);
    return parts.join(' · ') || 'Non saisis';
  }
}
