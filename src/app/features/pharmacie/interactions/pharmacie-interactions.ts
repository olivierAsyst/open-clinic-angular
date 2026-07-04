import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TableModule } from 'primeng/table';
import { MultiSelectModule } from 'primeng/multiselect';
import { MessageModule } from 'primeng/message';
import { DividerModule } from 'primeng/divider';

import { PharmacieService } from '../../../core/services/pharmacie.service';
import { InteractionMedicamenteuse } from '../../../core/models';

@Component({
  selector: 'app-pharmacie-interactions',
  standalone: true,
  imports: [RouterLink, FormsModule, CardModule, ButtonModule, TagModule, TableModule, MultiSelectModule, MessageModule, DividerModule],
  templateUrl: './pharmacie-interactions.html',
  styleUrl: './pharmacie-interactions.scss'
})
export class PharmacieInteractions {
  private readonly pharmacieService = inject(PharmacieService);

  readonly dciSelectionnees = signal<string[]>([]);
  readonly interactionsDetectees = signal<InteractionMedicamenteuse[]>([]);

  readonly allInteractions = this.pharmacieService.interactions;

  readonly dciOptions = computed(() =>
    this.pharmacieService.medicaments().map(m => ({ label: `${m.dci} (${m.nomCommercial})`, value: m.dci }))
  );

  verifier(): void {
    const resultats = this.pharmacieService.verifierInteractions(this.dciSelectionnees());
    this.interactionsDetectees.set(resultats);
  }

  resetVerification(): void {
    this.dciSelectionnees.set([]);
    this.interactionsDetectees.set([]);
  }

  severiteSeverity(severite: InteractionMedicamenteuse['severite']): 'danger' | 'warn' | 'info' | 'secondary' {
    const map: Record<string, any> = {
      'Contre-indiquée': 'danger', 'Majeure': 'danger',
      'Modérée': 'warn', 'Mineure': 'info'
    };
    return map[severite] ?? 'secondary';
  }

  severiteIcon(severite: InteractionMedicamenteuse['severite']): string {
    const map: Record<string, string> = {
      'Contre-indiquée': 'pi pi-ban', 'Majeure': 'pi pi-times-circle',
      'Modérée': 'pi pi-exclamation-triangle', 'Mineure': 'pi pi-info-circle'
    };
    return map[severite] ?? 'pi pi-circle';
  }
}
