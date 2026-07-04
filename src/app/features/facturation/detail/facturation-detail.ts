import { Component, inject, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { DialogModule } from 'primeng/dialog';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { TooltipModule } from 'primeng/tooltip';

import { FacturationService } from '../../../core/services/facturation.service';
import { PatientService } from '../../../core/services/patient.service';
import { Paiement, ModePaiement } from '../../../core/models';

@Component({
  selector: 'app-facturation-detail',
  standalone: true,
  imports: [RouterLink, FormsModule, DatePipe, DecimalPipe, CardModule, TableModule, TagModule,
    ButtonModule, DividerModule, DialogModule, SelectModule, InputTextModule, InputNumberModule, TooltipModule],
  templateUrl: './facturation-detail.html',
  styleUrl: './facturation-detail.scss'
})
export class FacturationDetail {
  private readonly route = inject(ActivatedRoute);
  readonly facturationService = inject(FacturationService);
  private readonly patientService = inject(PatientService);

  readonly factureId = computed(() => this.route.snapshot.paramMap.get('id') ?? '');
  readonly facture = computed(() => this.facturationService.getById(this.factureId()));
  readonly patient = computed(() => {
    const f = this.facture();
    return f ? this.patientService.getById(f.patientId) : undefined;
  });

  // Formulaire paiement
  readonly paiementDialogVisible = signal(false);
  readonly montantPaiement = signal(0);
  readonly devisePaiement = signal<'CDF' | 'USD'>('CDF');
  readonly modePaiement = signal<ModePaiement>('Espèces CDF');
  readonly referencePaiement = signal('');

  readonly modeOptions: { label: string; value: ModePaiement }[] = [
    { label: 'Espèces CDF', value: 'Espèces CDF' },
    { label: 'Espèces USD', value: 'Espèces USD' },
    { label: 'Mobile Money (M-PESA)', value: 'Mobile Money' },
    { label: 'Mutuelle / Assurance', value: 'Mutuelle' },
    { label: 'Virement bancaire', value: 'Virement' },
  ];

  ouvrirPaiement(): void {
    const f = this.facture();
    this.montantPaiement.set(f?.montantRestant ?? 0);
    this.modePaiement.set('Espèces CDF');
    this.devisePaiement.set('CDF');
    this.referencePaiement.set('');
    this.paiementDialogVisible.set(true);
  }

  confirmerPaiement(): void {
    const f = this.facture();
    if (!f) return;
    const paiement: Paiement = {
      id: 'pay' + Date.now(),
      factureId: f.id,
      date: new Date().toISOString(),
      montant: this.montantPaiement(),
      devise: this.devisePaiement(),
      mode: this.modePaiement(),
      reference: this.referencePaiement() || undefined,
      caissier: 'Caissier (session actuelle)'
    };
    this.facturationService.enregistrerPaiement(f.id, paiement);
    this.paiementDialogVisible.set(false);
  }

  formatMontant(m: number, devise: 'CDF' | 'USD' = 'CDF'): string {
    return this.facturationService.formatMontant(m, devise);
  }

  pourcentagePaye(f: { montantPaye: number; montantTotal: number }): number {
    return f.montantTotal === 0 ? 0 : Math.round((f.montantPaye / f.montantTotal) * 100);
  }

  statutSeverity(statut: string): 'success' | 'warn' | 'danger' | 'secondary' {
    const map: Record<string, any> = { 'Payée': 'success', 'En attente': 'danger', 'Partiellement payée': 'warn', 'Annulée': 'secondary' };
    return map[statut] ?? 'secondary';
  }

  modePaiementIcon(mode: string): string {
    const icons: Record<string, string> = { 'Espèces CDF': 'pi-money-bill', 'Espèces USD': 'pi-dollar', 'Mobile Money': 'pi-mobile', 'Mutuelle': 'pi-shield', 'Virement': 'pi-building' };
    return 'pi ' + (icons[mode] ?? 'pi-credit-card');
  }
}
