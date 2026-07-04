import { Patient } from '../models';

export const PATIENTS_MOCK: Patient[] = [
  {
    id: 'p001', numeroDossier: 'HGU-2026-00147', nom: 'Mwamba', postnom: 'Kasongo', prenom: 'Jean-Pierre',
    sexe: 'M', dateNaissance: '1985-03-12', lieuNaissance: 'Uvira', adresse: 'Avenue Lumumba, Q. Kasenga',
    commune: 'Uvira', ville: 'Uvira', telephone: '+243 970 123 456', telephoneUrgence: '+243 970 654 321',
    contactUrgenceNom: 'Marie Mwamba (épouse)', profession: 'Commerçant', groupeSanguin: 'O+',
    empreinteEnregistree: true, allergies: ['Pénicilline'], statut: 'Hospitalisé', dateCreation: '2024-01-15',
    assurance: { type: 'Mutuelle', nom: 'Mutuelle des Commerçants d\'Uvira', numeroAdherent: 'MCU-3321', tauxCouverture: 60 }
  },
  {
    id: 'p002', numeroDossier: 'HGU-2026-00148', nom: 'Bahati', postnom: 'Ntakirutimana', prenom: 'Espérance',
    sexe: 'F', dateNaissance: '1992-07-25', lieuNaissance: 'Bukavu', adresse: 'Quartier Ibanda, Av. de la Paix',
    commune: 'Ibanda', ville: 'Bukavu', telephone: '+243 998 234 567',
    contactUrgenceNom: 'Joseph Bahati (frère)', telephoneUrgence: '+243 998 765 432',
    profession: 'Enseignante', groupeSanguin: 'A+',
    empreinteEnregistree: true, allergies: [], statut: 'Ambulatoire', dateCreation: '2025-06-02',
    assurance: { type: 'Aucune' }
  },
  {
    id: 'p003', numeroDossier: 'HGU-2026-00149', nom: 'Kalumba', postnom: 'Mulamba', prenom: 'Grace',
    sexe: 'F', dateNaissance: '2018-11-03', lieuNaissance: 'Baraka', adresse: 'Cité Baraka, Q. Centre',
    commune: 'Fizi', ville: 'Baraka', telephone: '+243 819 345 678',
    contactUrgenceNom: 'Christine Kalumba (mère)', telephoneUrgence: '+243 819 345 678',
    profession: 'N/A (enfant)', groupeSanguin: 'B+',
    empreinteEnregistree: false, allergies: ['Amoxicilline'], statut: 'Hospitalisé', dateCreation: '2026-06-20',
    assurance: { type: 'Aucune' }
  },
  {
    id: 'p004', numeroDossier: 'HGU-2026-00150', nom: 'Mushobekwa', postnom: 'Tabu', prenom: 'Daniel',
    sexe: 'M', dateNaissance: '1968-01-30', lieuNaissance: 'Goma', adresse: 'Quartier Katindo, Av. du Lac',
    commune: 'Goma', ville: 'Goma', telephone: '+243 815 456 789',
    contactUrgenceNom: 'Patricia Mushobekwa (fille)', telephoneUrgence: '+243 815 987 654',
    profession: 'Fonctionnaire retraité', groupeSanguin: 'AB+',
    empreinteEnregistree: true, allergies: ['Sulfamides', 'Aspirine'], statut: 'Hospitalisé', dateCreation: '2023-09-10',
    assurance: { type: 'Employeur', nom: 'Caisse de Pension Fonction Publique', numeroAdherent: 'CPFP-9981', tauxCouverture: 80 }
  },
  {
    id: 'p005', numeroDossier: 'HGU-2026-00151', nom: 'Furaha', postnom: 'Bisimwa', prenom: 'Alice',
    sexe: 'F', dateNaissance: '1999-05-18', lieuNaissance: 'Uvira', adresse: 'Quartier Kalundu',
    commune: 'Uvira', ville: 'Uvira', telephone: '+243 990 567 890',
    contactUrgenceNom: 'Patrick Furaha (époux)', telephoneUrgence: '+243 990 098 765',
    profession: 'Couturière', groupeSanguin: 'O-',
    empreinteEnregistree: true, allergies: [], statut: 'Ambulatoire', dateCreation: '2025-11-22',
    assurance: { type: 'Mutuelle', nom: 'MUSCOD Uvira', numeroAdherent: 'MUS-7765', tauxCouverture: 50 }
  },
  {
    id: 'p006', numeroDossier: 'HGU-2026-00152', nom: 'Ruzindana', postnom: 'Mugisho', prenom: 'Eric',
    sexe: 'M', dateNaissance: '1978-09-09', lieuNaissance: 'Bukavu', adresse: 'Avenue Mushununu',
    commune: 'Kadutu', ville: 'Bukavu', telephone: '+243 977 678 901',
    contactUrgenceNom: 'Solange Ruzindana (épouse)', telephoneUrgence: '+243 977 109 876',
    profession: 'Chauffeur', groupeSanguin: 'A-',
    empreinteEnregistree: true, allergies: ['Iode'], statut: 'Sorti', dateCreation: '2024-04-18',
    assurance: { type: 'Aucune' }
  },
  {
    id: 'p007', numeroDossier: 'HGU-2026-00153', nom: 'Chiza', postnom: 'Wakilongo', prenom: 'Béatrice',
    sexe: 'F', dateNaissance: '1955-12-01', lieuNaissance: 'Fizi', adresse: 'Localité Mboko',
    commune: 'Fizi', ville: 'Baraka', telephone: '+243 829 789 012',
    contactUrgenceNom: 'Emmanuel Chiza (fils)', telephoneUrgence: '+243 829 210 987',
    profession: 'Cultivatrice', groupeSanguin: 'B-',
    empreinteEnregistree: false, allergies: [], statut: 'Hospitalisé', dateCreation: '2026-06-25',
    assurance: { type: 'Aucune' }
  },
  {
    id: 'p008', numeroDossier: 'HGU-2026-00154', nom: 'Bisimwa', postnom: 'Cirhuza', prenom: 'Patrick',
    sexe: 'M', dateNaissance: '2001-02-14', lieuNaissance: 'Uvira', adresse: 'Quartier Kasenga, Av. 24 Novembre',
    commune: 'Uvira', ville: 'Uvira', telephone: '+243 991 890 123',
    contactUrgenceNom: 'Floribert Bisimwa (père)', telephoneUrgence: '+243 991 321 098',
    profession: 'Étudiant', groupeSanguin: 'O+',
    empreinteEnregistree: true, allergies: [], statut: 'Ambulatoire', dateCreation: '2026-01-09',
    assurance: { type: 'Aucune' }
  },
  {
    id: 'p009', numeroDossier: 'HGU-2026-00155', nom: 'Nshombo', postnom: 'Kabuya', prenom: 'Sylvie',
    sexe: 'F', dateNaissance: '1990-08-21', lieuNaissance: 'Goma', adresse: 'Quartier Mabanga Sud',
    commune: 'Goma', ville: 'Goma', telephone: '+243 818 901 234',
    contactUrgenceNom: 'Christian Nshombo (époux)', telephoneUrgence: '+243 818 432 109',
    profession: 'Infirmière', groupeSanguin: 'A+',
    empreinteEnregistree: true, allergies: ['Latex'], statut: 'Hospitalisé', dateCreation: '2026-06-28',
    assurance: { type: 'Assurance privée', nom: 'SONAS Santé', numeroAdherent: 'SON-44521', tauxCouverture: 70 }
  },
  {
    id: 'p010', numeroDossier: 'HGU-2026-00156', nom: 'Zawadi', postnom: 'Mapendo', prenom: 'Olivier',
    sexe: 'M', dateNaissance: '2015-06-30', lieuNaissance: 'Baraka', adresse: 'Cité Baraka, Q. Kalemie',
    commune: 'Fizi', ville: 'Baraka', telephone: '+243 820 012 345',
    contactUrgenceNom: 'Mapendo Zawadi (père)', telephoneUrgence: '+243 820 543 210',
    profession: 'N/A (enfant)', groupeSanguin: 'AB-',
    empreinteEnregistree: false, allergies: [], statut: 'Ambulatoire', dateCreation: '2026-05-14',
    assurance: { type: 'Aucune' }
  },
  {
    id: 'p011', numeroDossier: 'HGU-2026-00157', nom: 'Tshibangu', postnom: 'Kalala', prenom: 'Augustin',
    sexe: 'M', dateNaissance: '1973-04-04', lieuNaissance: 'Bukavu', adresse: 'Quartier Nyawera',
    commune: 'Ibanda', ville: 'Bukavu', telephone: '+243 976 123 098',
    contactUrgenceNom: 'Henriette Tshibangu (épouse)', telephoneUrgence: '+243 976 890 765',
    profession: 'Pasteur', groupeSanguin: 'O+',
    empreinteEnregistree: true, allergies: ['Codéine'], statut: 'Décédé', dateCreation: '2022-03-03',
    assurance: { type: 'Aucune' }
  },
  {
    id: 'p012', numeroDossier: 'HGU-2026-00158', nom: 'Amani', postnom: 'Lwango', prenom: 'Christelle',
    sexe: 'F', dateNaissance: '1996-10-17', lieuNaissance: 'Uvira', adresse: 'Quartier Mulongwe',
    commune: 'Uvira', ville: 'Uvira', telephone: '+243 992 234 109',
    contactUrgenceNom: 'Désiré Amani (frère)', telephoneUrgence: '+243 992 901 876',
    profession: 'Vendeuse au marché', groupeSanguin: 'B+',
    empreinteEnregistree: true, allergies: [], statut: 'Hospitalisé', dateCreation: '2026-06-29',
    assurance: { type: 'Mutuelle', nom: 'Mutuelle des Femmes Commerçantes', numeroAdherent: 'MFC-1290', tauxCouverture: 55 }
  },
];
