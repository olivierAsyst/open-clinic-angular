export type Sexe = 'M' | 'F';

export type StatutPatient = 'Ambulatoire' | 'Hospitalisé' | 'Sorti' | 'Décédé' | 'Transféré';

export interface Patient {
  id: string;
  numeroDossier: string;
  nom: string;
  postnom: string;
  prenom: string;
  sexe: Sexe;
  dateNaissance: string; // ISO
  lieuNaissance: string;
  adresse: string;
  commune: string;
  ville: string;
  telephone: string;
  telephoneUrgence?: string;
  contactUrgenceNom?: string;
  profession?: string;
  groupeSanguin?: string;
  photoUrl?: string;
  empreinteEnregistree: boolean;
  allergies: string[];
  statut: StatutPatient;
  dateCreation: string;
  assurance?: AssurancePatient;
}

export interface AssurancePatient {
  type: 'Aucune' | 'Mutuelle' | 'Assurance privée' | 'Employeur';
  nom?: string;
  numeroAdherent?: string;
  tauxCouverture?: number; // pourcentage
}

export type TypeEpisode = 'Consultation externe' | 'Hospitalisation' | 'Urgence';
export type MotifSortie = 'Guéri' | 'Amélioré' | 'Transféré' | 'Décédé' | 'Sorti contre avis médical' | 'Fugue';

export interface Lit {
  id: string;
  numero: string;
  service: string;
  salle: string;
  occupe: boolean;
  patientId?: string;
}

export interface Episode {
  id: string;
  patientId: string;
  type: TypeEpisode;
  service: string;
  litId?: string;
  dateAdmission: string;
  dateSortie?: string;
  motifSortie?: MotifSortie;
  medecinReferent: string;
  motifAdmission: string;
  enCours: boolean;
}

export interface SignesVitaux {
  poids?: number;
  taille?: number;
  temperature?: number;
  tensionSystolique?: number;
  tensionDiastolique?: number;
  frequenceCardiaque?: number;
  frequenceRespiratoire?: number;
  saturationO2?: number;
  dateMesure: string;
}
