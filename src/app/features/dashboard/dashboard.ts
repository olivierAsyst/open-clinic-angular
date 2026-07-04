import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ProgressBarModule } from 'primeng/progressbar';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ChartModule } from 'primeng/chart';

import { PatientService } from '../../core/services/patient.service';
import { AdtService } from '../../core/services/adt.service';
import { PharmacieService } from '../../core/services/pharmacie.service';
import { FacturationService } from '../../core/services/facturation.service';
import { DossierCliniqueService } from '../../core/services/dossier-clinique.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CardModule, TagModule, ProgressBarModule, TableModule, ButtonModule, ChartModule, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private readonly patientService = inject(PatientService);
  private readonly adtService = inject(AdtService);
  private readonly pharmacieService = inject(PharmacieService);
  private readonly facturationService = inject(FacturationService);
  private readonly dossierService = inject(DossierCliniqueService);

  readonly totalPatients = this.patientService.totalPatients;
  readonly patientsHospitalises = this.patientService.patientsHospitalises;
  readonly patientsAmbulatoires = this.patientService.patientsAmbulatoires;

  readonly tauxOccupation = this.adtService.tauxOccupation;
  readonly litsOccupes = this.adtService.litsOccupes;
  readonly litsDisponibles = this.adtService.litsDisponibles;
  readonly servicesAvecLits = this.adtService.servicesAvecLits;

  readonly medicamentsStockBas = this.pharmacieService.medicamentsStockBas;
  readonly medicamentsPerimesProche = this.pharmacieService.medicamentsPerimesProche;

  readonly chiffreAffaires = this.facturationService.chiffreAffairesTotal;
  readonly montantImpaye = this.facturationService.montantImpaye;
  readonly tauxRecouvrement = this.facturationService.tauxRecouvrement;
  readonly facturesEnAttente = this.facturationService.facturesEnAttente;

  readonly resultatsCritiques = this.dossierService.resultatsCritiques;
  readonly examensEnCours = this.dossierService.examensEnCours;

  readonly episodesEnCours = computed(() =>
    this.adtService.episodesEnCours()
      .slice(0, 6)
      .map(ep => ({
        ...ep,
        patient: this.patientService.getById(ep.patientId)
      }))
  );

  readonly chartDataOccupation = computed(() => ({
    labels: this.servicesAvecLits().map(s => s.service),
    datasets: [
      {
        label: 'Lits occupés',
        backgroundColor: '#0d6caa',
        borderRadius: 6,
        data: this.servicesAvecLits().map(s => s.occupes)
      },
      {
        label: 'Lits disponibles',
        backgroundColor: '#bfe3f5',
        borderRadius: 6,
        data: this.servicesAvecLits().map(s => s.total - s.occupes)
      }
    ]
  }));

  readonly chartOptions = {
    plugins: { legend: { position: 'bottom' } },
    scales: {
      x: { stacked: true, grid: { display: false } },
      y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } }
    },
    maintainAspectRatio: false
  };

  readonly chartDataPaiements = computed(() => {
    const repartition = this.facturationService.repartitionParMode();
    return {
      labels: repartition.map(r => r.mode),
      datasets: [{
        data: repartition.map(r => r.montant),
        backgroundColor: ['#0d6caa', '#7fdfb8', '#f4a236', '#e8746c', '#9b7fdf']
      }]
    };
  });

  readonly chartOptionsPie = {
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
    maintainAspectRatio: false
  };

  formatMontant(m: number): string {
    return this.facturationService.formatMontant(m);
  }

  nomComplet(patientId: string | undefined): string {
    if (!patientId) return '—';
    const p = this.patientService.getById(patientId);
    return p ? this.patientService.nomComplet(p) : '—';
  }
}
