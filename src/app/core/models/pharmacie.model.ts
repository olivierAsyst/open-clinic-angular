export interface Medicament {
  id: string;
  dci: string; // Dénomination Commune Internationale
  nomCommercial: string;
  forme: 'Comprimé' | 'Sirop' | 'Injectable' | 'Pommade' | 'Suppositoire' | 'Gélule' | 'Solution';
  dosage: string;
  classeTherapeutique: string;
  codeRxNorm?: string;
  prixUnitaire: number; // en CDF
  prixUnitaireUSD?: number;
  stockActuel: number;
  stockMinimum: number;
  stockMaximum: number;
  unite: string;
  datePeremption: string;
  lot: string;
  fournisseur: string;
  emplacement: string;
}

export type SeveriteInteraction = 'Mineure' | 'Modérée' | 'Majeure' | 'Contre-indiquée';

export interface InteractionMedicamenteuse {
  medicamentA: string;
  medicamentB: string;
  severite: SeveriteInteraction;
  description: string;
  recommandation: string;
}

export interface MouvementStock {
  id: string;
  medicamentId: string;
  type: 'Entrée' | 'Sortie' | 'Ajustement' | 'Péremption';
  quantite: number;
  date: string;
  motif: string;
  responsable: string;
}

export interface Dispensation {
  id: string;
  patientId: string;
  patientNom: string;
  prescriptionId?: string;
  date: string;
  medicaments: LigneDispensation[];
  pharmacien: string;
  statut: 'En attente' | 'Dispensé' | 'Partiellement dispensé' | 'Annulé';
  montantTotal: number;
}

export interface LigneDispensation {
  medicamentId: string;
  nomMedicament: string;
  quantitePresrite: number;
  quantiteDispensee: number;
  posologie: string;
  prixUnitaire: number;
}
