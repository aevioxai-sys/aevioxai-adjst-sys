import { Component, inject, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ClaimService } from '../../services/claim.service';

@Component({
  selector: 'app-claim-dashboard',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './claim-dashboard.html',
  styleUrl: './claim-dashboard.css',
})
export class ClaimDashboard implements OnInit {
  private router = inject(Router);
  private claimService = inject(ClaimService);

  displayedColumns: string[] = ['id', 'policyholder', 'type', 'amount', 'status', 'date', 'action'];

  get dataSource() {
    return this.claimService.claims();
  }

  ngOnInit() {
    // Clear any active claim when returning to the dashboard
    this.claimService.setActiveClaim(null);
  }

  viewClaim(row: any) {
    this.router.navigate(['/claims', row.id]);
  }
}
