import { Facture, TarifActe } from '../models';

export const TARIFS_MOCK: TarifActe[] = [
  { id: 't001', code: 'CONS-GEN', libelle: 'Consultation médecine générale', categorie: 'Consultation', prixCDF: 5000, prixUSD: 1.80 },
  { id: 't002', code: 'CONS-SPEC', libelle: 'Consultation spécialisée', categorie: 'Consultation', prixCDF: 10000, prixUSD: 3.60 },
  { id: 't003', code: 'HOSP-JOUR', libelle: 'Forfait journalier d\'hospitalisation', categorie: 'Hospitalisation', prixCDF: 15000, prixUSD: 5.40 },
  { id: 't004', code: 'LAB-GE', libelle: 'Goutte épaisse (paludisme)', categorie: 'Examen labo', prixCDF: 3000, prixUSD: 1.08 },
  { id: 't005', code: 'LAB-HEMO', libelle: 'Hémogramme complet', categorie: 'Examen labo', prixCDF: 8000, prixUSD: 2.88 },
  { id: 't006', code: 'LAB-GLYC', libelle: 'Glycémie', categorie: 'Examen labo', prixCDF: 4000, prixUSD: 1.44 },
  { id: 't007', code: 'IMG-RX', libelle: 'Radiographie standard', categorie: 'Imagerie', prixCDF: 18000, prixUSD: 6.50 },
  { id: 't008', code: 'CHIR-APPEND', libelle: 'Appendicectomie', categorie: 'Intervention', prixCDF: 250000, prixUSD: 90.00 },
  { id: 't009', code: 'CHIR-HERNIE', libelle: 'Cure de hernie inguinale', categorie: 'Intervention', prixCDF: 220000, prixUSD: 79.00 },
  { id: 't010', code: 'MAT-ACCOUCH', libelle: 'Accouchement normal', categorie: 'Intervention', prixCDF: 60000, prixUSD: 21.50 },
];

export const FACTURES_MOCK: Facture[] = [
  {
    id: 'f001', numero: 'FACT-2026-0421', patientId: 'p001', patientNom: 'Mwamba Kasongo Jean-Pierre',
    episodeId: 'e001', dateEmission: '2026-06-26T08:50:00',
    lignes: [
      { id: 'lf001', type: 'Consultation', libelle: 'Consultation médecine générale', quantite: 1, prixUnitaire: 5000, montantTotal: 5000, prisEnChargeAssurance: 3000, resteACharge: 2000 },
      { id: 'lf002', type: 'Examen labo', libelle: 'Goutte épaisse (paludisme)', quantite: 1, prixUnitaire: 3000, montantTotal: 3000, prisEnChargeAssurance: 1800, resteACharge: 1200 },
      { id: 'lf003', type: 'Examen labo', libelle: 'Hémogramme complet', quantite: 1, prixUnitaire: 8000, montantTotal: 8000, prisEnChargeAssurance: 4800, resteACharge: 3200 },
      { id: 'lf004', type: 'Hospitalisation', libelle: 'Forfait journalier d\'hospitalisation', quantite: 4, prixUnitaire: 15000, montantTotal: 60000, prisEnChargeAssurance: 36000, resteACharge: 24000 },
      { id: 'lf005', type: 'Pharmacie', libelle: 'Médicaments (ASAQ + Paracétamol)', quantite: 1, prixUnitaire: 10500, montantTotal: 10500, prisEnChargeAssurance: 6300, resteACharge: 4200 },
    ],
    montantTotal: 86500, montantPaye: 50000, montantRestant: 36500, statut: 'Partiellement payée',
    assurance: { nom: 'Mutuelle des Commerçants d\'Uvira', tauxCouverture: 60, montantCouvert: 51900 },
    paiements: [
      { id: 'pay001', factureId: 'f001', date: '2026-06-26T09:00:00', montant: 30000, devise: 'CDF', mode: 'Espèces CDF', caissier: 'Caissière Annie Furaha' },
      { id: 'pay002', factureId: 'f001', date: '2026-06-28T14:00:00', montant: 20000, devise: 'CDF', mode: 'Mobile Money', reference: 'MP-998213', caissier: 'Caissière Annie Furaha' },
    ]
  },
  {
    id: 'f002', numero: 'FACT-2026-0422', patientId: 'p002', patientNom: 'Bahati Ntakirutimana Espérance',
    episodeId: 'e002', dateEmission: '2026-06-29T11:05:00',
    lignes: [
      { id: 'lf006', type: 'Consultation', libelle: 'Consultation médecine générale', quantite: 1, prixUnitaire: 5000, montantTotal: 5000, prisEnChargeAssurance: 0, resteACharge: 5000 },
      { id: 'lf007', type: 'Examen labo', libelle: 'Glycémie à jeun', quantite: 1, prixUnitaire: 4000, montantTotal: 4000, prisEnChargeAssurance: 0, resteACharge: 4000 },
      { id: 'lf008', type: 'Pharmacie', libelle: 'Metformine 850mg (3 mois)', quantite: 1, prixUnitaire: 45000, montantTotal: 45000, prisEnChargeAssurance: 0, resteACharge: 45000 },
    ],
    montantTotal: 54000, montantPaye: 54000, montantRestant: 0, statut: 'Payée',
    paiements: [
      { id: 'pay003', factureId: 'f002', date: '2026-06-29T11:10:00', montant: 54000, devise: 'CDF', mode: 'Espèces CDF', caissier: 'Caissier Patrick Bisimwa' },
    ]
  },
  {
    id: 'f003', numero: 'FACT-2026-0423', patientId: 'p003', patientNom: 'Kalumba Mulamba Grace',
    episodeId: 'e003', dateEmission: '2026-06-27T14:35:00',
    lignes: [
      { id: 'lf009', type: 'Consultation', libelle: 'Consultation pédiatrie', quantite: 1, prixUnitaire: 10000, montantTotal: 10000, prisEnChargeAssurance: 0, resteACharge: 10000 },
      { id: 'lf010', type: 'Hospitalisation', libelle: 'Forfait journalier d\'hospitalisation', quantite: 3, prixUnitaire: 15000, montantTotal: 45000, prisEnChargeAssurance: 0, resteACharge: 45000 },
      { id: 'lf011', type: 'Pharmacie', libelle: 'SRO + Zinc', quantite: 1, prixUnitaire: 3900, montantTotal: 3900, prisEnChargeAssurance: 0, resteACharge: 3900 },
    ],
    montantTotal: 58900, montantPaye: 20000, montantRestant: 38900, statut: 'Partiellement payée',
    paiements: [
      { id: 'pay004', factureId: 'f003', date: '2026-06-27T15:00:00', montant: 20000, devise: 'CDF', mode: 'Espèces CDF', caissier: 'Caissière Annie Furaha' },
    ]
  },
  {
    id: 'f004', numero: 'FACT-2026-0424', patientId: 'p004', patientNom: 'Mushobekwa Tabu Daniel',
    episodeId: 'e004', dateEmission: '2026-06-24T09:30:00',
    lignes: [
      { id: 'lf012', type: 'Consultation', libelle: 'Consultation spécialisée (cardiologie)', quantite: 1, prixUnitaire: 10000, montantTotal: 10000, prisEnChargeAssurance: 8000, resteACharge: 2000 },
      { id: 'lf013', type: 'Imagerie', libelle: 'Radiographie thoracique', quantite: 1, prixUnitaire: 18000, montantTotal: 18000, prisEnChargeAssurance: 14400, resteACharge: 3600 },
      { id: 'lf014', type: 'Hospitalisation', libelle: 'Forfait journalier d\'hospitalisation', quantite: 6, prixUnitaire: 15000, montantTotal: 90000, prisEnChargeAssurance: 72000, resteACharge: 18000 },
      { id: 'lf015', type: 'Pharmacie', libelle: 'Furosémide + Lisinopril', quantite: 1, prixUnitaire: 11250, montantTotal: 11250, prisEnChargeAssurance: 9000, resteACharge: 2250 },
    ],
    montantTotal: 129250, montantPaye: 100000, montantRestant: 29250, statut: 'Partiellement payée',
    assurance: { nom: 'Caisse de Pension Fonction Publique', tauxCouverture: 80, montantCouvert: 103400 },
    paiements: [
      { id: 'pay005', factureId: 'f004', date: '2026-06-24T10:00:00', montant: 50000, devise: 'CDF', mode: 'Espèces CDF', caissier: 'Caissier Patrick Bisimwa' },
      { id: 'pay006', factureId: 'f004', date: '2026-06-27T16:00:00', montant: 50000, devise: 'CDF', mode: 'Mobile Money', reference: 'OM-552187', caissier: 'Caissier Patrick Bisimwa' },
    ]
  },
  {
    id: 'f005', numero: 'FACT-2026-0425', patientId: 'p012', patientNom: 'Amani Lwango Christelle',
    episodeId: 'e011', dateEmission: '2026-06-29T06:30:00',
    lignes: [
      { id: 'lf016', type: 'Intervention', libelle: 'Cure de hernie inguinale', quantite: 1, prixUnitaire: 220000, montantTotal: 220000, prisEnChargeAssurance: 121000, resteACharge: 99000 },
      { id: 'lf017', type: 'Hospitalisation', libelle: 'Forfait journalier d\'hospitalisation', quantite: 2, prixUnitaire: 15000, montantTotal: 30000, prisEnChargeAssurance: 16500, resteACharge: 13500 },
    ],
    montantTotal: 250000, montantPaye: 0, montantRestant: 250000, statut: 'En attente',
    assurance: { nom: 'Mutuelle des Femmes Commerçantes', tauxCouverture: 55, montantCouvert: 137500 },
    paiements: []
  },
  {
    id: 'f006', numero: 'FACT-2026-0426', patientId: 'p009', patientNom: 'Nshombo Kabuya Sylvie',
    episodeId: 'e009', dateEmission: '2026-06-29T04:00:00',
    lignes: [
      { id: 'lf018', type: 'Intervention', libelle: 'Accouchement normal', quantite: 1, prixUnitaire: 60000, montantTotal: 60000, prisEnChargeAssurance: 42000, resteACharge: 18000 },
      { id: 'lf019', type: 'Examen labo', libelle: 'Groupage sanguin Rhésus', quantite: 1, prixUnitaire: 5000, montantTotal: 5000, prisEnChargeAssurance: 3500, resteACharge: 1500 },
    ],
    montantTotal: 65000, montantPaye: 19500, montantRestant: 45500, statut: 'Partiellement payée',
    assurance: { nom: 'SONAS Santé', tauxCouverture: 70, montantCouvert: 45500 },
    paiements: [
      { id: 'pay007', factureId: 'f006', date: '2026-06-29T05:00:00', montant: 19500, devise: 'CDF', mode: 'Espèces CDF', caissier: 'Caissière Annie Furaha' },
    ]
  },
];
