import { Medicament, InteractionMedicamenteuse, Dispensation } from '../models';

export const MEDICAMENTS_MOCK: Medicament[] = [
  { id: 'm001', dci: 'Artésunate + Amodiaquine', nomCommercial: 'ASAQ Winthrop', forme: 'Comprimé', dosage: '100mg/270mg',
    classeTherapeutique: 'Antipaludique', codeRxNorm: 'RX-83291', prixUnitaire: 1500, prixUnitaireUSD: 0.55,
    stockActuel: 420, stockMinimum: 200, stockMaximum: 1000, unite: 'comprimé', datePeremption: '2027-08-15', lot: 'LOT-ASQ-2601', fournisseur: 'SCMS RDC', emplacement: 'Étagère A1' },
  { id: 'm002', dci: 'Artéméther + Luméfantrine', nomCommercial: 'Coartem', forme: 'Comprimé', dosage: '20mg/120mg',
    classeTherapeutique: 'Antipaludique', codeRxNorm: 'RX-83310', prixUnitaire: 2200, prixUnitaireUSD: 0.80,
    stockActuel: 85, stockMinimum: 150, stockMaximum: 800, unite: 'comprimé', datePeremption: '2026-12-01', lot: 'LOT-CTM-2554', fournisseur: 'Novartis/Fond Mondial', emplacement: 'Étagère A1' },
  { id: 'm003', dci: 'Quinine', nomCommercial: 'Quinimax', forme: 'Injectable', dosage: '400mg/4ml',
    classeTherapeutique: 'Antipaludique', prixUnitaire: 3500, prixUnitaireUSD: 1.27,
    stockActuel: 12, stockMinimum: 50, stockMaximum: 300, unite: 'ampoule', datePeremption: '2026-09-10', lot: 'LOT-QNM-2498', fournisseur: 'Sanofi', emplacement: 'Réfrigérateur B' },
  { id: 'm004', dci: 'Amoxicilline', nomCommercial: 'Amoxicilline DCI', forme: 'Gélule', dosage: '500mg',
    classeTherapeutique: 'Antibiotique', codeRxNorm: 'RX-723', prixUnitaire: 200, prixUnitaireUSD: 0.07,
    stockActuel: 1240, stockMinimum: 500, stockMaximum: 3000, unite: 'gélule', datePeremption: '2027-02-20', lot: 'LOT-AMX-2611', fournisseur: 'CAMEBU', emplacement: 'Étagère B2' },
  { id: 'm005', dci: 'Paracétamol', nomCommercial: 'Doliprane générique', forme: 'Comprimé', dosage: '500mg',
    classeTherapeutique: 'Antalgique/Antipyrétique', codeRxNorm: 'RX-161', prixUnitaire: 100, prixUnitaireUSD: 0.04,
    stockActuel: 3200, stockMinimum: 1000, stockMaximum: 5000, unite: 'comprimé', datePeremption: '2027-11-30', lot: 'LOT-PCM-2588', fournisseur: 'CAMEBU', emplacement: 'Étagère C1' },
  { id: 'm006', dci: 'Diclofénac', nomCommercial: 'Voltarène générique', forme: 'Injectable', dosage: '75mg/3ml',
    classeTherapeutique: 'Anti-inflammatoire', prixUnitaire: 800, prixUnitaireUSD: 0.29,
    stockActuel: 45, stockMinimum: 80, stockMaximum: 300, unite: 'ampoule', datePeremption: '2026-07-15', lot: 'LOT-DCF-2440', fournisseur: 'Pharmakina', emplacement: 'Étagère B3' },
  { id: 'm007', dci: 'Ceftriaxone', nomCommercial: 'Rocephin générique', forme: 'Injectable', dosage: '1g',
    classeTherapeutique: 'Antibiotique', codeRxNorm: 'RX-2193', prixUnitaire: 4500, prixUnitaireUSD: 1.64,
    stockActuel: 6, stockMinimum: 40, stockMaximum: 200, unite: 'flacon', datePeremption: '2026-07-05', lot: 'LOT-CFT-2399', fournisseur: 'SCMS RDC', emplacement: 'Réfrigérateur B' },
  { id: 'm008', dci: 'Métronidazole', nomCommercial: 'Flagyl générique', forme: 'Comprimé', dosage: '500mg',
    classeTherapeutique: 'Antibiotique/Antiparasitaire', prixUnitaire: 150, prixUnitaireUSD: 0.05,
    stockActuel: 890, stockMinimum: 300, stockMaximum: 1500, unite: 'comprimé', datePeremption: '2027-04-12', lot: 'LOT-MTZ-2570', fournisseur: 'CAMEBU', emplacement: 'Étagère B2' },
  { id: 'm009', dci: 'Fer + Acide folique', nomCommercial: 'Ferrofol', forme: 'Comprimé', dosage: '200mg/0.4mg',
    classeTherapeutique: 'Antianémique', prixUnitaire: 80, prixUnitaireUSD: 0.03,
    stockActuel: 1500, stockMinimum: 600, stockMaximum: 2500, unite: 'comprimé', datePeremption: '2027-10-01', lot: 'LOT-FFL-2602', fournisseur: 'UNICEF', emplacement: 'Étagère C2' },
  { id: 'm010', dci: 'Vitamine A', nomCommercial: 'Vitamine A 200 000 UI', forme: 'Gélule', dosage: '200 000 UI',
    classeTherapeutique: 'Vitamine', prixUnitaire: 50, prixUnitaireUSD: 0.02,
    stockActuel: 600, stockMinimum: 200, stockMaximum: 1000, unite: 'gélule', datePeremption: '2027-06-18', lot: 'LOT-VTA-2598', fournisseur: 'UNICEF', emplacement: 'Étagère C2' },
  { id: 'm011', dci: 'Albendazole', nomCommercial: 'Zentel', forme: 'Comprimé', dosage: '400mg',
    classeTherapeutique: 'Antiparasitaire', prixUnitaire: 120, prixUnitaireUSD: 0.04,
    stockActuel: 980, stockMinimum: 300, stockMaximum: 1500, unite: 'comprimé', datePeremption: '2027-03-22', lot: 'LOT-ALB-2580', fournisseur: 'CAMEBU', emplacement: 'Étagère C1' },
  { id: 'm012', dci: 'Metformine', nomCommercial: 'Glucophage générique', forme: 'Comprimé', dosage: '850mg',
    classeTherapeutique: 'Antidiabétique', codeRxNorm: 'RX-6809', prixUnitaire: 250, prixUnitaireUSD: 0.09,
    stockActuel: 540, stockMinimum: 200, stockMaximum: 1000, unite: 'comprimé', datePeremption: '2027-01-30', lot: 'LOT-MTF-2555', fournisseur: 'Pharmakina', emplacement: 'Étagère D1' },
  { id: 'm013', dci: 'Glibenclamide', nomCommercial: 'Daonil générique', forme: 'Comprimé', dosage: '5mg',
    classeTherapeutique: 'Antidiabétique', prixUnitaire: 180, prixUnitaireUSD: 0.07,
    stockActuel: 320, stockMinimum: 150, stockMaximum: 800, unite: 'comprimé', datePeremption: '2026-08-09', lot: 'LOT-GLB-2470', fournisseur: 'Pharmakina', emplacement: 'Étagère D1' },
  { id: 'm020', dci: 'Sels de Réhydratation Orale', nomCommercial: 'SRO OMS', forme: 'Solution', dosage: 'Sachet 1L',
    classeTherapeutique: 'Réhydratant', prixUnitaire: 300, prixUnitaireUSD: 0.11,
    stockActuel: 760, stockMinimum: 300, stockMaximum: 1500, unite: 'sachet', datePeremption: '2027-09-01', lot: 'LOT-SRO-2599', fournisseur: 'UNICEF', emplacement: 'Étagère C3' },
  { id: 'm021', dci: 'Zinc', nomCommercial: 'Zinc 20mg pédiatrique', forme: 'Comprimé', dosage: '20mg',
    classeTherapeutique: 'Supplément', prixUnitaire: 90, prixUnitaireUSD: 0.03,
    stockActuel: 410, stockMinimum: 200, stockMaximum: 1000, unite: 'comprimé', datePeremption: '2027-05-14', lot: 'LOT-ZNC-2590', fournisseur: 'UNICEF', emplacement: 'Étagère C3' },
  { id: 'm030', dci: 'Furosémide', nomCommercial: 'Lasilix générique', forme: 'Injectable', dosage: '40mg/4ml',
    classeTherapeutique: 'Diurétique', codeRxNorm: 'RX-4603', prixUnitaire: 600, prixUnitaireUSD: 0.22,
    stockActuel: 95, stockMinimum: 60, stockMaximum: 300, unite: 'ampoule', datePeremption: '2026-11-20', lot: 'LOT-FRS-2530', fournisseur: 'SCMS RDC', emplacement: 'Étagère B3' },
  { id: 'm031', dci: 'Lisinopril', nomCommercial: 'Zestril générique', forme: 'Comprimé', dosage: '10mg',
    classeTherapeutique: 'Antihypertenseur (IEC)', codeRxNorm: 'RX-29046', prixUnitaire: 350, prixUnitaireUSD: 0.13,
    stockActuel: 280, stockMinimum: 150, stockMaximum: 800, unite: 'comprimé', datePeremption: '2027-02-08', lot: 'LOT-LSN-2560', fournisseur: 'Pharmakina', emplacement: 'Étagère D2' },
  { id: 'm032', dci: 'Amlodipine', nomCommercial: 'Amlor générique', forme: 'Comprimé', dosage: '5mg',
    classeTherapeutique: 'Antihypertenseur (inhibiteur calcique)', codeRxNorm: 'RX-17767', prixUnitaire: 300, prixUnitaireUSD: 0.11,
    stockActuel: 310, stockMinimum: 150, stockMaximum: 800, unite: 'comprimé', datePeremption: '2027-04-25', lot: 'LOT-AML-2575', fournisseur: 'Pharmakina', emplacement: 'Étagère D2' },
  { id: 'm040', dci: 'Warfarine', nomCommercial: 'Coumadine', forme: 'Comprimé', dosage: '5mg',
    classeTherapeutique: 'Anticoagulant', codeRxNorm: 'RX-11289', prixUnitaire: 400, prixUnitaireUSD: 0.15,
    stockActuel: 60, stockMinimum: 40, stockMaximum: 200, unite: 'comprimé', datePeremption: '2026-07-02', lot: 'LOT-WRF-2410', fournisseur: 'Pharmakina', emplacement: 'Étagère D3' },
];

export const INTERACTIONS_MOCK: InteractionMedicamenteuse[] = [
  {
    medicamentA: 'Warfarine', medicamentB: 'Métronidazole', severite: 'Majeure',
    description: 'Le métronidazole inhibe le métabolisme de la warfarine, augmentant significativement le risque hémorragique.',
    recommandation: 'Éviter l\'association. Si indispensable, réduire la dose de warfarine de 30 à 50% et surveiller l\'INR de près.'
  },
  {
    medicamentA: 'Ceftriaxone', medicamentB: 'Lisinopril', severite: 'Mineure',
    description: 'Aucune interaction cliniquement significative identifiée entre ces deux molécules.',
    recommandation: 'Association possible sans précaution particulière.'
  },
  {
    medicamentA: 'Amoxicilline', medicamentB: 'Allopurinol', severite: 'Modérée',
    description: 'Risque accru de réactions cutanées (éruptions) lors de l\'association.',
    recommandation: 'Surveiller l\'apparition de signes cutanés. Informer le patient.'
  },
  {
    medicamentA: 'Glibenclamide', medicamentB: 'Lisinopril', severite: 'Modérée',
    description: 'Les IEC peuvent potentialiser l\'effet hypoglycémiant des sulfamides hypoglycémiants.',
    recommandation: 'Renforcer la surveillance glycémique en début d\'association.'
  },
  {
    medicamentA: 'Furosémide', medicamentB: 'Glibenclamide', severite: 'Mineure',
    description: 'Le furosémide peut légèrement diminuer l\'efficacité hypoglycémiante.',
    recommandation: 'Surveillance glycémique de routine suffisante.'
  },
  {
    medicamentA: 'Quinine', medicamentB: 'Furosémide', severite: 'Contre-indiquée',
    description: 'Risque majeur de torsade de pointes par allongement cumulé de l\'intervalle QT, surtout en cas d\'hypokaliémie induite par le furosémide.',
    recommandation: 'Association contre-indiquée. Privilégier un antipaludique alternatif (ASAQ ou Coartem) si possible.'
  },
];

export const DISPENSATIONS_MOCK: Dispensation[] = [
  {
    id: 'disp001', patientId: 'p001', patientNom: 'Mwamba Kasongo Jean-Pierre', prescriptionId: 'c001',
    date: '2026-06-26T11:00:00', pharmacien: 'Pharm. Christelle Nabintu', statut: 'Dispensé',
    medicaments: [
      { medicamentId: 'm001', nomMedicament: 'ASAQ 100mg/270mg', quantitePresrite: 6, quantiteDispensee: 6, posologie: '1 cp 2x/j x3j', prixUnitaire: 1500 },
      { medicamentId: 'm005', nomMedicament: 'Paracétamol 500mg', quantitePresrite: 15, quantiteDispensee: 15, posologie: '1 cp 3x/j si fièvre', prixUnitaire: 100 },
    ],
    montantTotal: 10500
  },
  {
    id: 'disp002', patientId: 'p002', patientNom: 'Bahati Ntakirutimana Espérance', prescriptionId: 'c002',
    date: '2026-06-29T11:30:00', pharmacien: 'Pharm. Christelle Nabintu', statut: 'Dispensé',
    medicaments: [
      { medicamentId: 'm012', nomMedicament: 'Metformine 850mg', quantitePresrite: 180, quantiteDispensee: 180, posologie: '1 cp matin et soir', prixUnitaire: 250 },
    ],
    montantTotal: 45000
  },
  {
    id: 'disp003', patientId: 'p003', patientNom: 'Kalumba Mulamba Grace', prescriptionId: 'c003',
    date: '2026-06-27T15:30:00', pharmacien: 'Pharm. Olivier Mbusa', statut: 'Dispensé',
    medicaments: [
      { medicamentId: 'm020', nomMedicament: 'SRO OMS', quantitePresrite: 10, quantiteDispensee: 10, posologie: '200ml après chaque selle', prixUnitaire: 300 },
      { medicamentId: 'm021', nomMedicament: 'Zinc 20mg', quantitePresrite: 10, quantiteDispensee: 10, posologie: '1 cp/jour', prixUnitaire: 90 },
    ],
    montantTotal: 3900
  },
  {
    id: 'disp004', patientId: 'p004', patientNom: 'Mushobekwa Tabu Daniel', prescriptionId: 'c004',
    date: '2026-06-24T10:30:00', pharmacien: 'Pharm. Olivier Mbusa', statut: 'Partiellement dispensé',
    medicaments: [
      { medicamentId: 'm030', nomMedicament: 'Furosémide 40mg', quantitePresrite: 10, quantiteDispensee: 10, posologie: '1 amp IV 2x/j', prixUnitaire: 600 },
      { medicamentId: 'm031', nomMedicament: 'Lisinopril 10mg', quantitePresrite: 30, quantiteDispensee: 15, posologie: '1 cp/jour', prixUnitaire: 350 },
    ],
    montantTotal: 11250
  },
  {
    id: 'disp005', patientId: 'p007', patientNom: 'Chiza Wakilongo Béatrice', prescriptionId: 'c005',
    date: '2026-06-28T17:30:00', pharmacien: 'Pharm. Christelle Nabintu', statut: 'En attente',
    medicaments: [
      { medicamentId: 'm031', nomMedicament: 'Lisinopril 10mg', quantitePresrite: 30, quantiteDispensee: 0, posologie: '1 cp matin', prixUnitaire: 350 },
      { medicamentId: 'm032', nomMedicament: 'Amlodipine 5mg', quantitePresrite: 30, quantiteDispensee: 0, posologie: '1 cp soir', prixUnitaire: 300 },
    ],
    montantTotal: 19500
  },
];
