import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-calls-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './calls-list.html',
  styleUrl: './calls-list.css'
})
export class CallsList {
  callStats = [
    { label: 'Total Calls', value: '4,821', icon: 'call', color: 'blue' },
    { label: 'AI Resolution', value: '78%', icon: 'bolt', color: 'purple' },
    { label: 'Avg Wait Time', value: '1.2m', icon: 'timer', color: 'green' },
  ];

  displayedColumns: string[] = ['callId', 'agent', 'duration', 'aiScore', 'sentiment', 'action'];
  dataSource = [
    { callId: '#CALL-401', agent: 'Sarah Jenkins', duration: '5:24', aiScore: 92, sentiment: 'Positive' },
    { callId: '#CALL-402', agent: 'Michael Chen', duration: '8:12', aiScore: 85, sentiment: 'Neutral' },
    { callId: '#CALL-403', agent: 'Elena Rodriguez', duration: '3:45', aiScore: 98, sentiment: 'Positive' },
    { callId: '#CALL-404', agent: 'David Smith', duration: '12:10', aiScore: 72, sentiment: 'Frustrated' },
  ];
}
