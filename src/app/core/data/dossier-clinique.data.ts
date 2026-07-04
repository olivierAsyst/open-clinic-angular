import { Consultation, AntecedentMedical, ResultatLabo } from '../models';

export const CONSULTATIONS_MOCK: Consultation[] = [
  {
    id: 'c001', patientId: 'p001', episodeId: 'e001', date: '2026-06-26T08:45:00',
    medecin: 'Dr. Kasereka Mumbere', service: 'Médecine Interne',
    motif: 'Fièvre élevée, frissons, fatigue intense depuis 4 jours',
    anamnese: 'Patient rapporte fièvre à 39.5°C depuis 4 jours, frissons solennels, céphalées intenses, vomissements à deux reprises. Pas de notion de voyage récent. Habite zone endémique palustre.',
    examenPhysique: 'Patient fébrile, conscient, pâleur conjonctivale modérée. Splénomégalie discrète palpable. Pas de raideur de nuque. Auscultation cardio-pulmonaire normale.',
    signesVitaux: { poids: 68, taille: 172, temperature: 39.2, tensionArterielle: '110/70', frequenceCardiaque: 102, frequenceRespiratoire: 22, saturationO2: 96 },
    diagnostics: [
      { id: 'd001', codeICD10: 'B50.9', libelle: 'Paludisme à Plasmodium falciparum, sans précision', type: 'Principal' },
      { id: 'd002', codeICD10: 'D64.9', libelle: 'Anémie, sans précision', type: 'Secondaire' },
    ],
    prescriptions: [
      { medicamentId: 'm001', nomMedicament: 'Artésunate + Amodiaquine (ASAQ) 100mg', posologie: '1 cp 2x/jour pendant 3 jours', duree: '3 jours', quantite: 6 },
      { medicamentId: 'm005', nomMedicament: 'Paracétamol 500mg', posologie: '1 cp 3x/jour si fièvre', duree: '5 jours', quantite: 15 },
    ],
    examensDemandes: ['Goutte épaisse', 'Hémogramme complet'],
    notesEvolution: 'Bonne réponse au traitement antipaludique. Fièvre en baisse à J2.',
    statut: 'Validée'
  },
  {
    id: 'c002', patientId: 'p002', episodeId: 'e002', date: '2026-06-29T10:15:00',
    medecin: 'Dr. Aline Bahizire', service: 'Médecine Générale',
    motif: 'Contrôle glycémique de routine',
    anamnese: 'Patiente diabétique type 2 connue depuis 3 ans, sous Metformine. Se sent bien, pas de polyurie ni polydipsie marquée actuellement.',
    examenPhysique: 'Bon état général. Pas d\'œdème des membres inférieurs. Examen des pieds normal, pas de lésion.',
    signesVitaux: { poids: 74, taille: 165, temperature: 36.8, tensionArterielle: '125/80', frequenceCardiaque: 78, frequenceRespiratoire: 16, saturationO2: 98 },
    diagnostics: [
      { id: 'd003', codeICD10: 'E11.9', libelle: 'Diabète sucré de type 2, sans complication', type: 'Principal' },
    ],
    prescriptions: [
      { medicamentId: 'm012', nomMedicament: 'Metformine 850mg', posologie: '1 cp matin et soir', duree: '90 jours', quantite: 180 },
    ],
    examensDemandes: ['Glycémie à jeun', 'HbA1c'],
    notesEvolution: 'Bon contrôle glycémique. Poursuite traitement, RDV dans 3 mois.',
    statut: 'Validée'
  },
  {
    id: 'c003', patientId: 'p003', episodeId: 'e003', date: '2026-06-27T14:30:00',
    medecin: 'Dr. Espoir Ndjoli', service: 'Pédiatrie',
    motif: 'Diarrhées liquides fréquentes et vomissements depuis 2 jours',
    anamnese: 'Enfant de 7 ans, diarrhées hydriques abondantes (8 épisodes/jour), vomissements répétés, refus de boire. Mère rapporte léthargie progressive.',
    examenPhysique: 'Enfant somnolent, signe du pli cutané positif, yeux excavés, muqueuses sèches. Pas de fièvre.',
    signesVitaux: { poids: 18, taille: 110, temperature: 37.4, tensionArterielle: '90/60', frequenceCardiaque: 130, frequenceRespiratoire: 28, saturationO2: 97 },
    diagnostics: [
      { id: 'd004', codeICD10: 'A09', libelle: 'Gastro-entérite et colite d\'origine infectieuse non précisée', type: 'Principal' },
      { id: 'd005', codeICD10: 'E86', libelle: 'Déplétion volémique (déshydratation)', type: 'Secondaire' },
    ],
    prescriptions: [
      { medicamentId: 'm020', nomMedicament: 'Sels de Réhydratation Orale (SRO)', posologie: '200ml après chaque selle liquide', duree: '5 jours', quantite: 10 },
      { medicamentId: 'm021', nomMedicament: 'Zinc 20mg', posologie: '1 cp/jour', duree: '10 jours', quantite: 10 },
    ],
    examensDemandes: ['Examen parasitologique des selles', 'Ionogramme sanguin'],
    notesEvolution: 'Réhydratation IV initiale puis relais SRO. Amélioration clinique progressive.',
    statut: 'Validée'
  },
  {
    id: 'c004', patientId: 'p004', episodeId: 'e004', date: '2026-06-24T09:20:00',
    medecin: 'Dr. Kasereka Mumbere', service: 'Médecine Interne',
    motif: 'Dyspnée d\'effort majorée, œdèmes des membres inférieurs',
    anamnese: 'Patient hypertendu connu, cardiopathe. Dyspnée progressive depuis 1 semaine, orthopnée, œdèmes bilatéraux des chevilles remontant aux mollets.',
    examenPhysique: 'Patient en orthopnée, œdèmes godet ++ bilatéraux, turgescence jugulaire, râles crépitants bibasaux à l\'auscultation.',
    signesVitaux: { poids: 81, taille: 175, temperature: 36.5, tensionArterielle: '165/95', frequenceCardiaque: 96, frequenceRespiratoire: 26, saturationO2: 91 },
    diagnostics: [
      { id: 'd006', codeICD10: 'I50.9', libelle: 'Insuffisance cardiaque, sans précision', type: 'Principal' },
      { id: 'd007', codeICD10: 'I10', libelle: 'Hypertension essentielle (primitive)', type: 'Secondaire' },
    ],
    prescriptions: [
      { medicamentId: 'm030', nomMedicament: 'Furosémide 40mg injectable', posologie: '1 ampoule IV 2x/jour', duree: '5 jours', quantite: 10 },
      { medicamentId: 'm031', nomMedicament: 'Lisinopril 10mg', posologie: '1 cp/jour', duree: '30 jours', quantite: 30 },
    ],
    examensDemandes: ['Radiographie thoracique', 'Ionogramme', 'Créatininémie'],
    notesEvolution: 'Mise sous oxygène et diurétiques IV. Amélioration de la dyspnée à J3.',
    statut: 'Validée'
  },
  {
    id: 'c005', patientId: 'p007', episodeId: 'e007', date: '2026-06-28T16:40:00',
    medecin: 'Dr. Kasereka Mumbere', service: 'Médecine Interne',
    motif: 'Céphalées intenses, vision trouble',
    anamnese: 'Patiente hypertendue mal suivie. Céphalées occipitales pulsatiles depuis 2 jours, troubles visuels intermittents (phosphènes).',
    examenPhysique: 'Patiente algique, pas de déficit neurologique focal. Fond d\'œil non disponible sur place.',
    signesVitaux: { poids: 79, taille: 160, temperature: 36.9, tensionArterielle: '195/115', frequenceCardiaque: 88, frequenceRespiratoire: 18, saturationO2: 98 },
    diagnostics: [
      { id: 'd008', codeICD10: 'I10', libelle: 'Hypertension essentielle sévère non contrôlée', type: 'Principal' },
    ],
    prescriptions: [
      { medicamentId: 'm031', nomMedicament: 'Lisinopril 10mg', posologie: '1 cp matin', duree: '30 jours', quantite: 30 },
      { medicamentId: 'm032', nomMedicament: 'Amlodipine 5mg', posologie: '1 cp soir', duree: '30 jours', quantite: 30 },
    ],
    examensDemandes: ['Créatininémie', 'Bandelette urinaire'],
    notesEvolution: 'Tension en baisse progressive sous bithérapie.',
    statut: 'Validée'
  },
];

export const ANTECEDENTS_MOCK: AntecedentMedical[] = [
  { id: 'a001', patientId: 'p001', type: 'Allergie', description: 'Allergie à la Pénicilline (éruption cutanée)', severite: 'Modérée' },
  { id: 'a002', patientId: 'p001', type: 'Médical', description: 'Épisodes de paludisme récurrents (3 derniers en 2 ans)' },
  { id: 'a003', patientId: 'p002', type: 'Médical', description: 'Diabète sucré type 2 diagnostiqué en 2023', date: '2023-02-10' },
  { id: 'a004', patientId: 'p002', type: 'Familial', description: 'Mère diabétique, père hypertendu' },
  { id: 'a005', patientId: 'p003', type: 'Allergie', description: 'Allergie à l\'Amoxicilline (urticaire)', severite: 'Modérée' },
  { id: 'a006', patientId: 'p003', type: 'Vaccination', description: 'Calendrier vaccinal PEV complet à jour' },
  { id: 'a007', patientId: 'p004', type: 'Médical', description: 'Hypertension artérielle depuis 2015' },
  { id: 'a008', patientId: 'p004', type: 'Allergie', description: 'Allergie aux Sulfamides (choc anaphylactique en 2019)', severite: 'Sévère' },
  { id: 'a009', patientId: 'p004', type: 'Allergie', description: 'Intolérance à l\'Aspirine (troubles digestifs)', severite: 'Faible' },
  { id: 'a010', patientId: 'p004', type: 'Chirurgical', description: 'Cholécystectomie en 2018' },
  { id: 'a011', patientId: 'p007', type: 'Médical', description: 'Hypertension artérielle mal suivie depuis 2020' },
  { id: 'a012', patientId: 'p009', type: 'Allergie', description: 'Allergie au Latex (réaction cutanée)', severite: 'Modérée' },
  { id: 'a013', patientId: 'p009', type: 'Médical', description: 'Grossesse actuelle - 1ère grossesse (primipare)' },
];

export const RESULTATS_LABO_MOCK: ResultatLabo[] = [
  {
    id: 'r001', patientId: 'p001', consultationId: 'c001', dateDemande: '2026-06-26T09:00:00', dateResultat: '2026-06-26T10:30:00',
    typeExamen: 'Goutte épaisse', codeLOINC: '32700-7', resultat: 'Positif - Densité parasitaire élevée (+++)',
    statut: 'Critique', laborantin: 'Tech. Joseph Mwenze'
  },
  {
    id: 'r002', patientId: 'p001', consultationId: 'c001', dateDemande: '2026-06-26T09:00:00', dateResultat: '2026-06-26T10:45:00',
    typeExamen: 'Hémoglobine', codeLOINC: '718-7', resultat: '8.2', valeurReference: '13-17', unite: 'g/dL',
    statut: 'Critique', laborantin: 'Tech. Joseph Mwenze'
  },
  {
    id: 'r003', patientId: 'p002', consultationId: 'c002', dateDemande: '2026-06-29T10:30:00', dateResultat: '2026-06-29T11:15:00',
    typeExamen: 'Glycémie à jeun', codeLOINC: '1558-6', resultat: '6.8', valeurReference: '3.9-5.6', unite: 'mmol/L',
    statut: 'Validé', laborantin: 'Tech. Sarah Kavira'
  },
  {
    id: 'r004', patientId: 'p002', dateDemande: '2026-06-29T10:30:00', dateResultat: '2026-06-29T13:00:00',
    typeExamen: 'HbA1c', codeLOINC: '4548-4', resultat: '7.2', valeurReference: '< 7.0', unite: '%',
    statut: 'Validé', laborantin: 'Tech. Sarah Kavira'
  },
  {
    id: 'r005', patientId: 'p003', consultationId: 'c003', dateDemande: '2026-06-27T15:00:00',
    typeExamen: 'Examen parasitologique des selles', codeLOINC: '625-4',
    statut: 'En cours', laborantin: 'Tech. Joseph Mwenze'
  },
  {
    id: 'r006', patientId: 'p004', consultationId: 'c004', dateDemande: '2026-06-24T10:00:00', dateResultat: '2026-06-24T11:30:00',
    typeExamen: 'Créatininémie', codeLOINC: '2160-0', resultat: '142', valeurReference: '62-115', unite: 'µmol/L',
    statut: 'Critique', laborantin: 'Tech. Sarah Kavira'
  },
  {
    id: 'r007', patientId: 'p007', consultationId: 'c005', dateDemande: '2026-06-28T17:00:00',
    typeExamen: 'Bandelette urinaire', codeLOINC: '5803-2', resultat: 'Protéinurie ++',
    statut: 'Validé', laborantin: 'Tech. Joseph Mwenze'
  },
  {
    id: 'r008', patientId: 'p009', dateDemande: '2026-06-29T04:00:00', dateResultat: '2026-06-29T04:30:00',
    typeExamen: 'Groupage sanguin Rhésus', codeLOINC: '883-9', resultat: 'A+',
    statut: 'Validé', laborantin: 'Tech. Sarah Kavira'
  },
];
