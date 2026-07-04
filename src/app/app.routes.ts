import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard),
    title: 'Tableau de bord — OpenClinic GA'
  },
  {
    path: 'adt',
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('./features/adt/list/adt-list').then(m => m.AdtList), title: 'Admissions — OpenClinic GA' },
      { path: 'admission', loadComponent: () => import('./features/adt/admission/adt-admission').then(m => m.AdtAdmission), title: 'Nouvelle admission — OpenClinic GA' },
      { path: ':id', loadComponent: () => import('./features/adt/detail/adt-detail').then(m => m.AdtDetail), title: 'Détail patient — OpenClinic GA' },
    ]
  },
  {
    path: 'dossier-clinique',
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('./features/dossier-clinique/list/dossier-list').then(m => m.DossierList), title: 'Dossiers cliniques — OpenClinic GA' },
      { path: ':id', loadComponent: () => import('./features/dossier-clinique/detail/dossier-detail').then(m => m.DossierDetail), title: 'Dossier clinique — OpenClinic GA' },
    ]
  },
  {
    path: 'pharmacie',
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('./features/pharmacie/stock/pharmacie-stock').then(m => m.PharmacieStock), title: 'Stock Pharmacie — OpenClinic GA' },
      { path: 'dispensation', loadComponent: () => import('./features/pharmacie/dispensation/pharmacie-dispensation').then(m => m.PharmacieDispensation), title: 'Dispensation — OpenClinic GA' },
      { path: 'interactions', loadComponent: () => import('./features/pharmacie/interactions/pharmacie-interactions').then(m => m.PharmacieInteractions), title: 'Interactions médicamenteuses — OpenClinic GA' },
    ]
  },
  {
    path: 'facturation',
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('./features/facturation/list/facturation-list').then(m => m.FacturationList), title: 'Facturation — OpenClinic GA' },
      { path: 'caisse', loadComponent: () => import('./features/facturation/caisse/facturation-caisse').then(m => m.FacturationCaisse), title: 'Caisse — OpenClinic GA' },
      { path: ':id', loadComponent: () => import('./features/facturation/detail/facturation-detail').then(m => m.FacturationDetail), title: 'Facture — OpenClinic GA' },
    ]
  },
  { path: '**', redirectTo: 'dashboard' },
];
