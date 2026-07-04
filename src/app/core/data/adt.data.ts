import { Lit, Episode } from '../models';

export const LITS_MOCK: Lit[] = [
  // Service Médecine Interne
  { id: 'l001', numero: 'MI-01', service: 'Médecine Interne', salle: 'Salle A', occupe: true, patientId: 'p001' },
  { id: 'l002', numero: 'MI-02', service: 'Médecine Interne', salle: 'Salle A', occupe: true, patientId: 'p004' },
  { id: 'l003', numero: 'MI-03', service: 'Médecine Interne', salle: 'Salle A', occupe: false },
  { id: 'l004', numero: 'MI-04', service: 'Médecine Interne', salle: 'Salle B', occupe: false },
  { id: 'l005', numero: 'MI-05', service: 'Médecine Interne', salle: 'Salle B', occupe: true, patientId: 'p007' },
  // Pédiatrie
  { id: 'l006', numero: 'PED-01', service: 'Pédiatrie', salle: 'Salle Enfants 1', occupe: true, patientId: 'p003' },
  { id: 'l007', numero: 'PED-02', service: 'Pédiatrie', salle: 'Salle Enfants 1', occupe: false },
  { id: 'l008', numero: 'PED-03', service: 'Pédiatrie', salle: 'Salle Enfants 2', occupe: false },
  // Maternité
  { id: 'l009', numero: 'MAT-01', service: 'Maternité', salle: 'Salle Accouchement', occupe: true, patientId: 'p009' },
  { id: 'l010', numero: 'MAT-02', service: 'Maternité', salle: 'Salle Suites de couches', occupe: false },
  { id: 'l011', numero: 'MAT-03', service: 'Maternité', salle: 'Salle Suites de couches', occupe: false },
  // Chirurgie
  { id: 'l012', numero: 'CHIR-01', service: 'Chirurgie', salle: 'Salle Post-Op A', occupe: true, patientId: 'p012' },
  { id: 'l013', numero: 'CHIR-02', service: 'Chirurgie', salle: 'Salle Post-Op A', occupe: false },
  { id: 'l014', numero: 'CHIR-03', service: 'Chirurgie', salle: 'Salle Post-Op B', occupe: false },
  // Urgences
  { id: 'l015', numero: 'URG-01', service: 'Urgences', salle: 'Box Urgence', occupe: false },
  { id: 'l016', numero: 'URG-02', service: 'Urgences', salle: 'Box Urgence', occupe: false },
];

export const EPISODES_MOCK: Episode[] = [
  {
    id: 'e001', patientId: 'p001', type: 'Hospitalisation', service: 'Médecine Interne', litId: 'l001',
    dateAdmission: '2026-06-26T08:30:00', medecinReferent: 'Dr. Kasereka Mumbere',
    motifAdmission: 'Paludisme sévère avec anémie', enCours: true
  },
  {
    id: 'e002', patientId: 'p002', type: 'Consultation externe', service: 'Médecine Générale',
    dateAdmission: '2026-06-29T10:15:00', medecinReferent: 'Dr. Aline Bahizire',
    motifAdmission: 'Consultation de suivi diabète type 2', enCours: false, dateSortie: '2026-06-29T11:00:00', motifSortie: 'Amélioré'
  },
  {
    id: 'e003', patientId: 'p003', type: 'Hospitalisation', service: 'Pédiatrie', litId: 'l006',
    dateAdmission: '2026-06-27T14:00:00', medecinReferent: 'Dr. Espoir Ndjoli',
    motifAdmission: 'Gastro-entérite aiguë avec déshydratation', enCours: true
  },
  {
    id: 'e004', patientId: 'p004', type: 'Hospitalisation', service: 'Médecine Interne', litId: 'l002',
    dateAdmission: '2026-06-24T09:00:00', medecinReferent: 'Dr. Kasereka Mumbere',
    motifAdmission: 'Décompensation cardiaque', enCours: true
  },
  {
    id: 'e005', patientId: 'p005', type: 'Consultation externe', service: 'Gynécologie',
    dateAdmission: '2026-06-20T08:00:00', medecinReferent: 'Dr. Aline Bahizire',
    motifAdmission: 'Suivi de grossesse - 28 semaines', enCours: false, dateSortie: '2026-06-20T08:45:00', motifSortie: 'Guéri'
  },
  {
    id: 'e006', patientId: 'p006', type: 'Hospitalisation', service: 'Chirurgie',
    dateAdmission: '2026-04-15T07:00:00', medecinReferent: 'Dr. Bertin Lukoo',
    motifAdmission: 'Appendicectomie', enCours: false, dateSortie: '2026-04-19T10:00:00', motifSortie: 'Guéri'
  },
  {
    id: 'e007', patientId: 'p007', type: 'Hospitalisation', service: 'Médecine Interne', litId: 'l005',
    dateAdmission: '2026-06-28T16:20:00', medecinReferent: 'Dr. Kasereka Mumbere',
    motifAdmission: 'Hypertension artérielle compliquée', enCours: true
  },
  {
    id: 'e008', patientId: 'p008', type: 'Urgence', service: 'Urgences',
    dateAdmission: '2026-01-09T22:30:00', medecinReferent: 'Dr. Patrick Mirindi',
    motifAdmission: 'Accident de la route - traumatisme léger', enCours: false, dateSortie: '2026-01-10T01:00:00', motifSortie: 'Sorti contre avis médical'
  },
  {
    id: 'e009', patientId: 'p009', type: 'Hospitalisation', service: 'Maternité', litId: 'l009',
    dateAdmission: '2026-06-29T03:45:00', medecinReferent: 'Dr. Aline Bahizire',
    motifAdmission: 'Accouchement à terme', enCours: true
  },
  {
    id: 'e010', patientId: 'p011', type: 'Hospitalisation', service: 'Médecine Interne',
    dateAdmission: '2022-03-01T12:00:00', medecinReferent: 'Dr. Kasereka Mumbere',
    motifAdmission: 'Insuffisance rénale terminale', enCours: false, dateSortie: '2022-03-03T18:20:00', motifSortie: 'Décédé'
  },
  {
    id: 'e011', patientId: 'p012', type: 'Hospitalisation', service: 'Chirurgie', litId: 'l012',
    dateAdmission: '2026-06-29T06:00:00', medecinReferent: 'Dr. Bertin Lukoo',
    motifAdmission: 'Hernie inguinale - intervention chirurgicale', enCours: true
  },
];
