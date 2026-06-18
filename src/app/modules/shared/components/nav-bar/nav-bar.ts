import { Component, signal, output, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ClaimService } from '../../../claims/services/claim.service';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatListModule, MatIconModule, MatButtonModule, CommonModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  claimService = inject(ClaimService);
  isCollapsed = signal<boolean>(false);
  collapsedChange = output<boolean>();

  toggleCollapse() {
    this.isCollapsed.update(val => !val);
    this.collapsedChange.emit(this.isCollapsed());
  }
  navItems = [
    { label: 'Claims', icon: '֎', route: '/claims' },
    { label: 'Agents', icon: '✪', route: '/agents' },
    { label: 'Calls', icon: '✆', route: '/calls' },
  ];

  bottomItems = [
    { label: 'Settings', icon: 'settings', route: '/settings' },
    { label: 'Logout', icon: 'logout', action: () => this.logout() },
  ];

  logout() {
    console.log('Logging out...');
  }
}
