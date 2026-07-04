import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { ProgressBarModule } from 'primeng/progressbar';
import { DialogModule } from 'primeng/dialog';
import { MessageModule } from 'primeng/message';

import { PharmacieService } from '../../../core/services/pharmacie.service';
import { FacturationService } from '../../../core/services/facturation.service';
import { Medicament } from '../../../core/models';

@Component({
  selector: 'app-pharmacie-stock',
  standalone: true,
  imports: [RouterLink, FormsModule, DatePipe, CardModule, TableModule, TagModule, ButtonModule,
    InputTextModule, SelectModule, TooltipModule, ProgressBarModule, DialogModule, MessageModule],
  templateUrl: './pharmacie-stock.html',
  styleUrl: './pharmacie-stock.scss'
})
export class PharmacieStock {
  private readonly pharmacieService = inject(PharmacieService);
  private readonly facturationService = inject(FacturationService);

  readonly searchTerm = signal('');
  readonly filtreClasse = signal('');
  readonly filtreStatut = signal('');

  readonly totalMedicaments = this.pharmacieService.totalMedicaments;
  readonly stockBas = this.pharmacieService.medicamentsStockBas;
  readonly perimesProche = this.pharmacieService.medicamentsPerimesProche;
  readonly valeurStock = this.pharmacieService.valeurTotaleStock;

  readonly classesOptions = computed(() => {
    const classes = new Set(this.pharmacieService.medicaments().map(m => m.classeTherapeutique));
    return [{ label: 'Toutes les classes', value: '' }, ...Array.from(classes).sort().map(c => ({ label: c, value: c }))];
  });

  readonly statutOptions = [
    { label: 'Tous statuts', value: '' },
    { label: 'Stock normal', value: 'Normal' },
    { label: 'Stock critique', value: 'Critique' },
    { label: 'Rupture', value: 'Rupture' },
  ];

  readonly medicamentsFiltres = computed(() => {
    let list = this.searchTerm()
      ? this.pharmacieService.search(this.searchTerm())
      : this.pharmacieService.medicaments();
    if (this.filtreClasse()) list = list.filter(m => m.classeTherapeutique === this.filtreClasse());
    if (this.filtreStatut()) list = list.filter(m => this.pharmacieService.statutStock(m) === this.filtreStatut());
    return list;
  });

  // Dialog ajustement stock
  readonly dialogVisible = signal(false);
  readonly medicamentSelectionne = signal<Medicament | null>(null);
  readonly ajustementQty = signal(0);
  readonly ajustementMotif = signal('');

  statutStock(m: Medicament) { return this.pharmacieService.statutStock(m); }

  pourcentageStock(m: Medicament): number {
    return Math.round((m.stockActuel / m.stockMaximum) * 100);
  }

  ouvrirAjustement(m: Medicament): void {
    this.medicamentSelectionne.set(m);
    this.ajustementQty.set(0);
    this.ajustementMotif.set('');
    this.dialogVisible.set(true);
  }

  confirmerAjustement(): void {
    const m = this.medicamentSelectionne();
    if (!m) return;
    this.pharmacieService.ajusterStock(m.id, this.ajustementQty());
    this.dialogVisible.set(false);
  }

  formatMontant(m: number): string {
    return this.facturationService.formatMontant(m);
  }

  estBientotPerime(datePeremption: string): boolean {
    const date = new Date(datePeremption);
    const dans3mois = new Date();
    dans3mois.setMonth(dans3mois.getMonth() + 3);
    return date <= dans3mois;
  }
}
