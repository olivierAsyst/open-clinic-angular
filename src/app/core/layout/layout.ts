import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { MenuModule } from 'primeng/menu';
import { TooltipModule } from 'primeng/tooltip';
import { MenuItem } from 'primeng/api';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: string;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ButtonModule, AvatarModule, BadgeModule, MenuModule, TooltipModule],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class Layout {
  readonly sidebarCollapsed = signal(false);

  readonly navItems: NavItem[] = [
    { label: 'Tableau de bord', icon: 'pi pi-th-large', route: '/dashboard' },
    { label: 'Admissions (ADT)', icon: 'pi pi-id-card', route: '/adt' },
    { label: 'Dossier Clinique', icon: 'pi pi-file-edit', route: '/dossier-clinique' },
    { label: 'Pharmacie', icon: 'pi pi-heart', route: '/pharmacie' },
    { label: 'Facturation', icon: 'pi pi-wallet', route: '/facturation' },
  ];

  readonly userMenuItems: MenuItem[] = [
    { label: 'Mon profil', icon: 'pi pi-user' },
    { label: 'Paramètres', icon: 'pi pi-cog' },
    { separator: true },
    { label: 'Déconnexion', icon: 'pi pi-sign-out' }
  ];

  toggleSidebar(): void {
    this.sidebarCollapsed.update(v => !v);
  }
}
