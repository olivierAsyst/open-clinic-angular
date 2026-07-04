export type TypeActe = 'Consultation' | 'Hospitalisation' | 'Examen labo' | 'Imagerie' | 'Pharmacie' | 'Intervention' | 'Autre';
export type ModePaiement = 'Espèces CDF' | 'Espèces USD' | 'Mobile Money' | 'Mutuelle' | 'Assurance' | 'Virement';
export type StatutFacture = 'En attente' | 'Payée' | 'Partiellement payée' | 'Annulée' | 'En litige';

export interface LigneFacture {
  id: string;
  type: TypeActe;
  libelle: string;
  quantite: number;
  prixUnitaire: number; // CDF
  montantTotal: number;
  prisEnChargeAssurance: number; // montant couvert
  resteACharge: number;
}

export interface Facture {
  id: string;
  numero: string;
  patientId: string;
  patientNom: string;
  episodeId?: string;
  dateEmission: string;
  lignes: LigneFacture[];
  montantTotal: number;
  montantPaye: number;
  montantRestant: number;
  statut: StatutFacture;
  assurance?: {
    nom: string;
    tauxCouverture: number;
    montantCouvert: number;
  };
  paiements: Paiement[];
}

export interface Paiement {
  id: string;
  factureId: string;
  date: string;
  montant: number;
  devise: 'CDF' | 'USD';
  tauxChange?: number;
  mode: ModePaiement;
  reference?: string;
  caissier: string;
}

export interface TarifActe {
  id: string;
  code: string;
  libelle: string;
  categorie: TypeActe;
  prixCDF: number;
  prixUSD: number;
}
