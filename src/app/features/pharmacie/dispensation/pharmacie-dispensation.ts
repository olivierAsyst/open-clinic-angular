import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { TooltipModule } from 'primeng/tooltip';

import { PharmacieService } from '../../../core/services/pharmacie.service';
import { FacturationService } from '../../../core/services/facturation.service';
import { Dispensation } from '../../../core/models';

@Component({
  selector: 'app-pharmacie-dispensation',
  standalone: true,
  imports: [RouterLink, DatePipe, FormsModule, SlicePipe, CardModule, TableModule, TagModule, ButtonModule,
    SelectModule, DialogModule, DividerModule, TooltipModule],
  templateUrl: './pharmacie-dispensation.html',
  styleUrl: './pharmacie-dispensation.scss'
})
export class PharmacieDispensation {
  private readonly pharmacieService = inject(PharmacieService);
  private readonly facturationService = inject(FacturationService);

  readonly filtreStatut = signal('');
  readonly detailVisible = signal(false);
  readonly dispensationSelectionnee = signal<Dispensation | null>(null);

  readonly dispensationsEnAttente = this.pharmacieService.dispensationsEnAttente;

  readonly statutOptions = [
    { label: 'Tous statuts', value: '' },
    { label: 'En attente', value: 'En attente' },
    { label: 'Partiellement dispensé', value: 'Partiellement dispensé' },
    { label: 'Dispensé', value: 'Dispensé' },
    { label: 'Annulé', value: 'Annulé' },
  ];

  readonly dispensationsFiltrees = computed(() => {
    const all = this.pharmacieService.dispensations();
    if (!this.filtreStatut()) return all;
    return all.filter(d => d.statut === this.filtreStatut());
  });

  statutSeverity(statut: Dispensation['statut']): 'success' | 'warn' | 'danger' | 'secondary' | 'info' {
    const map: Record<string, any> = {
      'Dispensé': 'success', 'En attente': 'warn',
      'Partiellement dispensé': 'info', 'Annulé': 'danger'
    };
    return map[statut] ?? 'secondary';
  }

  ouvrirDetail(d: Dispensation): void {
    this.dispensationSelectionnee.set(d);
    this.detailVisible.set(true);
  }

  confirmerDispensation(d: Dispensation): void {
    this.pharmacieService.dispenser(d.id);
    this.detailVisible.set(false);
  }

  formatMontant(m: number): string {
    return this.facturationService.formatMontant(m);
  }

  montantLigne(prix: number, qty: number): string {
    return this.facturationService.formatMontant(prix * qty);
  }

  getMedicamentNom(id: string): string {
    return this.pharmacieService.getById(id)?.dci ?? id;
  }
}
