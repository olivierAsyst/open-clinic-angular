export interface Consultation {
  id: string;
  patientId: string;
  episodeId?: string;
  date: string;
  medecin: string;
  service: string;
  motif: string;
  anamnese: string;
  examenPhysique: string;
  signesVitaux: {
    poids?: number;
    taille?: number;
    temperature?: number;
    tensionArterielle?: string;
    frequenceCardiaque?: number;
    frequenceRespiratoire?: number;
    saturationO2?: number;
  };
  diagnostics: Diagnostic[];
  prescriptions: PrescriptionRef[];
  examensDemandes: string[];
  notesEvolution?: string;
  statut: 'Brouillon' | 'Validée';
}

export interface Diagnostic {
  id: string;
  codeICD10: string;
  libelle: string;
  type: 'Principal' | 'Secondaire';
}

export interface PrescriptionRef {
  medicamentId: string;
  nomMedicament: string;
  posologie: string;
  duree: string;
  quantite: number;
}

export interface AntecedentMedical {
  id: string;
  patientId: string;
  type: 'Médical' | 'Chirurgical' | 'Familial' | 'Allergie' | 'Vaccination';
  description: string;
  date?: string;
  severite?: 'Faible' | 'Modérée' | 'Sévère';
}

export interface ResultatLabo {
  id: string;
  patientId: string;
  consultationId?: string;
  dateDemande: string;
  dateResultat?: string;
  typeExamen: string;
  codeLOINC: string;
  resultat?: string;
  valeurReference?: string;
  unite?: string;
  statut: 'Demandé' | 'En cours' | 'Validé' | 'Critique';
  laborantin?: string;
}
