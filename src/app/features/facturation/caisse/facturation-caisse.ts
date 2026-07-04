import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, DecimalPipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { ChartModule } from 'primeng/chart';

import { FacturationService } from '../../../core/services/facturation.service';

@Component({
  selector: 'app-facturation-caisse',
  standalone: true,
  imports: [RouterLink, DatePipe, DecimalPipe, CardModule, TableModule, TagModule, ButtonModule, DividerModule, ChartModule],
  templateUrl: './facturation-caisse.html',
  styleUrl: './facturation-caisse.scss'
})
export class FacturationCaisse {
  readonly facturationService = inject(FacturationService);

  readonly dateAujourdhui = new Date();

  // Tous les paiements de toutes les factures
  readonly tousLesPaiements = computed(() =>
    this.facturationService.factures()
      .flatMap(f => f.paiements.map(p => ({
        ...p,
        patientNom: f.patientNom,
        factureNumero: f.numero
      })))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  );

  readonly totalEncaisseJour = computed(() =>
    this.tousLesPaiements().reduce((sum, p) => sum + p.montant, 0)
  );

  readonly recapModes = computed(() => {
    const modes = new Map<string, number>();
    for (const p of this.tousLesPaiements()) {
      modes.set(p.mode, (modes.get(p.mode) ?? 0) + p.montant);
    }
    return Array.from(modes.entries())
      .map(([mode, montant]) => ({ mode, montant }))
      .sort((a, b) => b.montant - a.montant);
  });

  readonly chartData = computed(() => ({
    labels: this.recapModes().map(r => r.mode),
    datasets: [{
      data: this.recapModes().map(r => r.montant),
      backgroundColor: ['#0d6caa', '#7fdfb8', '#f4a236', '#e8746c', '#9b7fdf'],
      borderWidth: 0
    }]
  }));

  readonly chartOptions = {
    plugins: { legend: { position: 'right' as const, labels: { boxWidth: 12, font: { size: 11 } } } },
    maintainAspectRatio: false
  };

  formatMontant(m: number): string {
    return this.facturationService.formatMontant(m);
  }

  modeIcon(mode: string): string {
    const icons: Record<string, string> = {
      'Espèces CDF': 'pi-money-bill', 'Espèces USD': 'pi-dollar',
      'Mobile Money': 'pi-mobile', 'Mutuelle': 'pi-shield', 'Virement': 'pi-building'
    };
    return 'pi ' + (icons[mode] ?? 'pi-credit-card');
  }
}
