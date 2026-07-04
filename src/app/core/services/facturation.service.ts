import { Injectable, signal, computed } from '@angular/core';
import { Facture, TarifActe, Paiement } from '../models';
import { FACTURES_MOCK, TARIFS_MOCK } from '../data/facturation.data';

@Injectable({ providedIn: 'root' })
export class FacturationService {
  private readonly _factures = signal<Facture[]>(FACTURES_MOCK);
  private readonly _tarifs = signal<TarifActe[]>(TARIFS_MOCK);

  readonly factures = this._factures.asReadonly();
  readonly tarifs = this._tarifs.asReadonly();

  readonly chiffreAffairesTotal = computed(() =>
    this._factures().reduce((sum, f) => sum + f.montantTotal, 0)
  );

  readonly montantEncaisse = computed(() =>
    this._factures().reduce((sum, f) => sum + f.montantPaye, 0)
  );

  readonly montantImpaye = computed(() =>
    this._factures().reduce((sum, f) => sum + f.montantRestant, 0)
  );

  readonly facturesEnAttente = computed(() =>
    this._factures().filter(f => f.statut === 'En attente' || f.statut === 'Partiellement payée')
  );

  readonly tauxRecouvrement = computed(() => {
    const total = this.chiffreAffairesTotal();
    return total === 0 ? 0 : Math.round((this.montantEncaisse() / total) * 100);
  });

  readonly repartitionParMode = computed(() => {
    const modes = new Map<string, number>();
    for (const f of this._factures()) {
      for (const p of f.paiements) {
        modes.set(p.mode, (modes.get(p.mode) ?? 0) + p.montant);
      }
    }
    return Array.from(modes.entries()).map(([mode, montant]) => ({ mode, montant }));
  });

  getById(id: string): Facture | undefined {
    return this._factures().find(f => f.id === id);
  }

  getByPatient(patientId: string): Facture[] {
    return this._factures()
      .filter(f => f.patientId === patientId)
      .sort((a, b) => new Date(b.dateEmission).getTime() - new Date(a.dateEmission).getTime());
  }

  enregistrerPaiement(factureId: string, paiement: Paiement): void {
    this._factures.update(list => list.map(f => {
      if (f.id !== factureId) return f;
      const nouveauxPaiements = [...f.paiements, paiement];
      const montantPaye = f.montantPaye + paiement.montant;
      const montantRestant = Math.max(0, f.montantTotal - montantPaye);
      const statut: Facture['statut'] = montantRestant === 0 ? 'Payée'
        : montantPaye > 0 ? 'Partiellement payée' : 'En attente';
      return { ...f, paiements: nouveauxPaiements, montantPaye, montantRestant, statut };
    }));
  }

  formatMontant(montant: number, devise: 'CDF' | 'USD' = 'CDF'): string {
    const formatted = new Intl.NumberFormat('fr-FR').format(Math.round(montant));
    return devise === 'CDF' ? `${formatted} FC` : `$${formatted}`;
  }

  /** Taux de change indicatif CDF -> USD (juin 2026, fictif pour démo) */
  readonly tauxChange = 2780;

  convertirEnUSD(montantCDF: number): number {
    return Math.round((montantCDF / this.tauxChange) * 100) / 100;
  }
}
