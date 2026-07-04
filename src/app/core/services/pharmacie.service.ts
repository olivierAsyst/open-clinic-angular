import { Injectable, signal, computed } from '@angular/core';
import { Medicament, InteractionMedicamenteuse, Dispensation } from '../models';
import { MEDICAMENTS_MOCK, INTERACTIONS_MOCK, DISPENSATIONS_MOCK } from '../data/pharmacie.data';

@Injectable({ providedIn: 'root' })
export class PharmacieService {
  private readonly _medicaments = signal<Medicament[]>(MEDICAMENTS_MOCK);
  private readonly _interactions = signal<InteractionMedicamenteuse[]>(INTERACTIONS_MOCK);
  private readonly _dispensations = signal<Dispensation[]>(DISPENSATIONS_MOCK);

  readonly medicaments = this._medicaments.asReadonly();
  readonly interactions = this._interactions.asReadonly();
  readonly dispensations = this._dispensations.asReadonly();

  readonly totalMedicaments = computed(() => this._medicaments().length);

  readonly medicamentsStockBas = computed(() =>
    this._medicaments().filter(m => m.stockActuel <= m.stockMinimum)
  );

  readonly medicamentsPerimesProche = computed(() => {
    const dansTroisMois = new Date();
    dansTroisMois.setMonth(dansTroisMois.getMonth() + 3);
    return this._medicaments().filter(m => new Date(m.datePeremption) <= dansTroisMois);
  });

  readonly valeurTotaleStock = computed(() =>
    this._medicaments().reduce((sum, m) => sum + (m.stockActuel * m.prixUnitaire), 0)
  );

  readonly dispensationsEnAttente = computed(() =>
    this._dispensations().filter(d => d.statut === 'En attente' || d.statut === 'Partiellement dispensé')
  );

  getById(id: string): Medicament | undefined {
    return this._medicaments().find(m => m.id === id);
  }

  search(term: string): Medicament[] {
    const t = term.trim().toLowerCase();
    if (!t) return this._medicaments();
    return this._medicaments().filter(m =>
      m.dci.toLowerCase().includes(t) ||
      m.nomCommercial.toLowerCase().includes(t) ||
      m.classeTherapeutique.toLowerCase().includes(t)
    );
  }

  statutStock(m: Medicament): 'Rupture' | 'Critique' | 'Normal' {
    if (m.stockActuel === 0) return 'Rupture';
    if (m.stockActuel <= m.stockMinimum) return 'Critique';
    return 'Normal';
  }

  /** Vérifie les interactions entre une liste de DCI de médicaments */
  verifierInteractions(dciList: string[]): InteractionMedicamenteuse[] {
    const resultats: InteractionMedicamenteuse[] = [];
    for (let i = 0; i < dciList.length; i++) {
      for (let j = i + 1; j < dciList.length; j++) {
        const interaction = this._interactions().find(int =>
          (int.medicamentA === dciList[i] && int.medicamentB === dciList[j]) ||
          (int.medicamentA === dciList[j] && int.medicamentB === dciList[i])
        );
        if (interaction) resultats.push(interaction);
      }
    }
    return resultats;
  }

  ajusterStock(medicamentId: string, delta: number): void {
    this._medicaments.update(list => list.map(m =>
      m.id === medicamentId ? { ...m, stockActuel: Math.max(0, m.stockActuel + delta) } : m
    ));
  }

  dispenser(dispensationId: string): void {
    const dispensation = this._dispensations().find(d => d.id === dispensationId);
    if (!dispensation) return;

    for (const ligne of dispensation.medicaments) {
      this.ajusterStock(ligne.medicamentId, -ligne.quantiteDispensee);
    }

    this._dispensations.update(list => list.map(d =>
      d.id === dispensationId ? { ...d, statut: 'Dispensé' as const } : d
    ));
  }

  creerDispensation(dispensation: Dispensation): void {
    this._dispensations.update(list => [dispensation, ...list]);
  }
}
