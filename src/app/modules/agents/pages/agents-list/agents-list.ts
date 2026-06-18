import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-agents-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './agents-list.html',
  styleUrl: './agents-list.css'
})
export class AgentsList {
  agentStats = [
    { label: 'Active Agents', value: '124', icon: 'person', color: 'blue' },
    { label: 'Avg Performance', value: '92%', icon: 'trending_up', color: 'green' },
    { label: 'Total Commissions', value: '$45,200', icon: 'payments', color: 'amber' },
  ];

  displayedColumns: string[] = ['name', 'region', 'activeClaims', 'rating', 'status', 'action'];
  dataSource = [
    { name: 'Sarah Jenkins', region: 'North America', activeClaims: 12, rating: 4.8, status: 'Online' },
    { name: 'Michael Chen', region: 'Asia Pacific', activeClaims: 8, rating: 4.5, status: 'Busy' },
    { name: 'Elena Rodriguez', region: 'Europe', activeClaims: 15, rating: 4.9, status: 'Online' },
    { name: 'David Smith', region: 'South America', activeClaims: 5, rating: 4.2, status: 'Offline' },
  ];
}
