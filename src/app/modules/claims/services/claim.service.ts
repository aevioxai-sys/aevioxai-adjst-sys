import { Injectable, signal, computed } from '@angular/core';

export interface Claim {
  id: string;
  policyholder: string;
  type: string;
  amount: string;
  status: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClaimService {
  activeClaimId = signal<string | null>(null);

  claims = signal<Claim[]>([
    { id: 'C-1401', policyholder: 'Spencer Lewis', type: 'Auto Insurance', amount: '$39,430.00', status: 'Pending', date: 'April 1, 2025' },
    { id: '#CLM-7821', policyholder: 'John Doe', type: 'Auto Insurance', amount: '$4,250.00', status: 'Pending', date: 'May 24, 2024' },
    { id: '#CLM-7822', policyholder: 'Alice Smith', type: 'Home Insurance', amount: '$12,800.00', status: 'Approved', date: 'May 22, 2024' },
    { id: '#CLM-7823', policyholder: 'Bob Wilson', type: 'Health Insurance', amount: '$850.00', status: 'Flagged', date: 'May 21, 2024' },
  ]);

  // Dynamic selector for active claim info
  activeClaim = computed(() => {
    const id = this.activeClaimId();
    if (!id) return null;
    return this.claims().find(c => c.id === id) || null;
  });

  // Track tab completion progress for each claim ID
  completedTabs = signal<{ [claimId: string]: { [tab: string]: boolean } }>({
    'C-1401': {
      'intake': false,
      'coverages': false,
      'liability': false,
      'damage': false,
      'subrogation': false
    }
  });

  // Track autoshop called status
  autoshopCalled = signal<{ [claimId: string]: boolean }>({
    'C-1401': false
  });

  setActiveClaim(id: string | null) {
    this.activeClaimId.set(id);
  }

  markTabComplete(claimId: string, tab: string, complete = true) {
    this.completedTabs.update(state => {
      const claimState = state[claimId] || {
        'intake': false,
        'coverages': false,
        'liability': false,
        'damage': false,
        'subrogation': false
      };
      return {
        ...state,
        [claimId]: {
          ...claimState,
          [tab]: complete
        }
      };
    });
  }

  setAutoshopCalled(claimId: string, called = true) {
    this.autoshopCalled.update(state => ({
      ...state,
      [claimId]: called
    }));
  }

  resetProgress(claimId: string) {
    this.completedTabs.update(state => ({
      ...state,
      [claimId]: {
        'intake': false,
        'coverages': false,
        'liability': false,
        'damage': false,
        'subrogation': false
      }
    }));
    this.autoshopCalled.update(state => ({
      ...state,
      [claimId]: false
    }));
  }
}
