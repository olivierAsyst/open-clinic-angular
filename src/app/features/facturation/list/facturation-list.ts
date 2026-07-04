import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe, SlicePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressBarModule } from 'primeng/progressbar';
import { ChartModule } from 'primeng/chart';
import { TooltipModule } from 'primeng/tooltip';

import { FacturationService } from '../../../core/services/facturation.service';
import { Facture } from '../../../core/models';

@Component({
  selector: 'app-facturation-list',
  standalone: true,
  imports: [RouterLink, FormsModule, DatePipe, DecimalPipe, SlicePipe, CardModule, TableModule, TagModule,
    ButtonModule, SelectModule, InputTextModule, ProgressBarModule, ChartModule, TooltipModule],
  templateUrl: './facturation-list.html',
  styleUrl: './facturation-list.scss'
})
export class FacturationList {
  readonly facturationService = inject(FacturationService);

  readonly searchTerm = signal('');
  readonly filtreStatut = signal('');

  readonly chiffreAffaires = this.facturationService.chiffreAffairesTotal;
  readonly montantEncaisse = this.facturationService.montantEncaisse;
  readonly montantImpaye = this.facturationService.montantImpaye;
  readonly tauxRecouvrement = this.facturationService.tauxRecouvrement;
  readonly facturesEnAttente = this.facturationService.facturesEnAttente;

  readonly statutOptions = [
    { label: 'Tous les statuts', value: '' },
    { label: 'En attente', value: 'En attente' },
    { label: 'Partiellement payée', value: 'Partiellement payée' },
    { label: 'Payée', value: 'Payée' },
    { label: 'Annulée', value: 'Annulée' },
  ];

  readonly facturesFiltrees = computed(() => {
    let list = this.facturationService.factures();
    if (this.searchTerm()) {
      const t = this.searchTerm().toLowerCase();
      list = list.filter(f => f.patientNom.toLowerCase().includes(t) || f.numero.toLowerCase().includes(t));
    }
    if (this.filtreStatut()) list = list.filter(f => f.statut === this.filtreStatut());
    return list.sort((a, b) => new Date(b.dateEmission).getTime() - new Date(a.dateEmission).getTime());
  });

  readonly chartPaiements = computed(() => ({
    labels: this.facturationService.repartitionParMode().map(r => r.mode),
    datasets: [{
      data: this.facturationService.repartitionParMode().map(r => r.montant),
      backgroundColor: ['#0d6caa', '#7fdfb8', '#f4a236', '#e8746c', '#9b7fdf', '#56bfdd'],
      borderWidth: 0
    }]
  }));

  readonly chartOptions = {
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
    maintainAspectRatio: false,
    cutout: '65%'
  };

  statutSeverity(statut: Facture['statut']): 'success' | 'warn' | 'danger' | 'secondary' | 'info' {
    const map: Record<string, any> = {
      'Payée': 'success', 'En attente': 'danger',
      'Partiellement payée': 'warn', 'Annulée': 'secondary', 'En litige': 'info'
    };
    return map[statut] ?? 'secondary';
  }

  formatMontant(m: number): string {
    return this.facturationService.formatMontant(m);
  }
}
