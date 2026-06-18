import { Component, inject, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { ClaimService } from '../../services/claim.service';

export interface TabDef {
  key: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-claim-detail',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, FormsModule],
  templateUrl: './claim-detail.html',
  styleUrl: './claim-detail.css',
})
export class ClaimDetail implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  claimService = inject(ClaimService);

  claimId = '';
  activeTab = signal<string>('intake');
  followUpText = '';
  isThinking = signal<boolean>(false);
  isCallingAutoshop = signal<boolean>(false);
  showCelebration = signal<boolean>(false);
  showFollowUpResponse = signal<boolean>(false);
  followUpResponse = signal<string>('');

  tabs: TabDef[] = [
    { key: 'intake', label: 'Intake', icon: 'description' },
    { key: 'coverages', label: 'Coverages', icon: 'shield' },
    { key: 'liability', label: 'Liability', icon: 'gavel' },
    { key: 'damage', label: 'Damage Assessment', icon: 'build' },
    { key: 'subrogation', label: 'Subrogation', icon: 'swap_horiz' },
  ];

  intakeTranscriptExpanded = signal<boolean>(false);

  // Computed: repair cost based on autoshop status
  repairCost = computed(() => {
    return this.claimService.autoshopCalled()[this.claimId] ? 5000 : 0;
  });

  isTabCompleted(tabKey: string): boolean {
    const progress = this.claimService.completedTabs()[this.claimId];
    return progress ? progress[tabKey] === true : false;
  }

  get currentTabIndex(): number {
    return this.tabs.findIndex(t => t.key === this.activeTab());
  }

  ngOnInit() {
    this.claimId = this.route.snapshot.paramMap.get('id') || '';
    this.claimService.setActiveClaim(this.claimId);
  }

  ngOnDestroy() {
    // Don't clear active claim here; let the dashboard clear it
  }

  selectTab(tabKey: string) {
    this.showFollowUpResponse.set(false);
    this.followUpText = '';

    if (tabKey === 'coverages' && !this.isTabCompleted('coverages')) {
      this.activeTab.set(tabKey);
      this.isThinking.set(true);
      setTimeout(() => {
        this.isThinking.set(false);
      }, 2000);
    } else {
      this.activeTab.set(tabKey);
    }
  }

  toggleTranscript() {
    this.intakeTranscriptExpanded.update(v => !v);
  }

  // --- AI Co-Pilot Actions ---

  onAccept() {
    const tab = this.activeTab();
    this.claimService.markTabComplete(this.claimId, tab);

    const idx = this.currentTabIndex;
    if (idx < this.tabs.length - 1) {
      // Advance to the next tab
      const nextTab = this.tabs[idx + 1].key;
      this.selectTab(nextTab);
    } else {
      // Final tab completed — show celebration
      this.showCelebration.set(true);
    }
  }

  onDecline() {
    console.log('Declined on tab:', this.activeTab());
  }

  onCallAutoshop() {
    this.isCallingAutoshop.set(true);
    setTimeout(() => {
      this.claimService.setAutoshopCalled(this.claimId, true);
      this.isCallingAutoshop.set(false);
    }, 2500);
  }

  onAskFollowUp() {
    if (!this.followUpText.trim()) return;
    const question = this.followUpText;
    this.followUpText = '';
    this.showFollowUpResponse.set(true);

    // Simulate AI response based on active tab
    const responses: { [key: string]: string } = {
      'intake': `Based on the intake transcript, all required information has been collected from ${this.claimService.activeClaim()?.policyholder || 'the claimant'}. The incident details, contact information, and vehicle data are complete.`,
      'coverages': 'The policy is active and all coverages have been verified. The comprehensive and collision coverage apply to this claim.',
      'liability': 'The liability analysis indicates the third party is 100% at fault based on the rear-end collision circumstances.',
      'damage': 'The damage assessment requires repair cost verification from the autoshop before we can proceed with the estimate.',
      'subrogation': 'The demand packet has been sent to the third party. We are currently waiting for their response.',
    };

    this.followUpResponse.set(responses[this.activeTab()] || 'I can help you with that. Let me analyze the current claim data.');
  }

  closeCelebration() {
    this.showCelebration.set(false);
    this.router.navigate(['/claims']);
  }

  goBackToDashboard() {
    this.router.navigate(['/claims']);
  }

  // --- Helper Data for Templates ---

  get intakeTranscript(): string {
    return `AI: Hi there. My name is David. And I am here to assist you with your car insurance claim today. First, are you and anyone else involved in a safe location? User: Yes. AI: That's good to hear. Start with your information. Could you please provide me with your full name? User: Yeah. Spencer Lewis. AI: Thank you Spencer. And what is your email address? User: spencerlewis183@gmail.com. AI: And your phone number? User: +16467715728. AI: Perfect. Now can you tell me about the vehicle involved? User: It's a 2023 BMW 2 Series. AI: What is the VIN number? User: 11111CKC8HR123456. AI: And the license plate? User: GHKJL3. AI: Thank you. Now, can you describe the incident? User: I was rear-ended by another vehicle at an intersection. The other driver forgot to hit the brakes and caused the collision. AI: When did the incident happen? User: March 31, 2025. AI: And where did it occur? User: Intersection of Grove Street and Scott Street near Alamo Square Park, San Francisco, CA.`;
  }

  get coverageData() {
    return [
      { type: 'Policy Period', details: '2/20/2023 - 7/15/2026' },
      { type: 'Underinsured Motorist', details: '$60,000 per person / per accident' },
      { type: 'Bodily Injury', details: '$115,000 per person / per accident' },
      { type: 'Comprehensive', details: '$600 deductible' },
      { type: 'Collision', details: '$1,000 deductible' },
      { type: 'Mechanical Breakdown', details: 'Up to $150,000' },
      { type: 'Emergency Road Service', details: 'Up to $150,000 per occurrence' },
    ];
  }

  get demandPacketData() {
    return [
      { type: '3rd Party Details', details: 'John Doe' },
      { type: 'Accident Report', details: 'Rear-ended by another vehicle. The other party forgot to hit the brakes and caused the collision.' },
      { type: 'Proof of Coverage', details: 'Policy active and verified' },
      { type: 'Liability Decision', details: '3rd party 100% at fault' },
      { type: 'Repair Receipts', details: 'Total repairs: $5,000' },
      { type: 'Vehicle Appraisal', details: 'Pre-accident value: $39,430' },
    ];
  }

  // AI Co-Pilot data per tab
  get copilotData() {
    const tab = this.activeTab();
    const autoshopCalled = this.claimService.autoshopCalled()[this.claimId] || false;

    const data: { [key: string]: any } = {
      'intake': {
        summary: 'All necessary information is present. Ready to proceed.',
        reasoning: 'All necessary information is present. The incident explanation, date filed, incident location, claim number, date of loss, and type of loss are all included.',
        primaryAction: 'Accept',
        secondaryAction: 'Decline',
      },
      'coverages': {
        summary: 'Policy coverages verified. Ready to proceed.',
        reasoning: 'All coverage types have been verified against the active policy. Comprehensive and collision coverages are applicable to this claim type.',
        primaryAction: 'Accept',
        secondaryAction: 'Decline',
      },
      'liability': {
        summary: 'Liability determined (0% vs 100%). Ready to proceed.',
        reasoning: 'The incident was caused by the other party rear-ending the policy holder. Therefore, the full liability is assigned to the third party who failed to hit the brakes.',
        primaryAction: 'Accept',
        secondaryAction: 'Decline',
        faultDistribution: {
          policyHolder: 0,
          thirdParty: 100,
        },
      },
      'damage': autoshopCalled ? {
        summary: 'Repair costs obtained. Ready to proceed.',
        reasoning: 'Repair costs have been obtained from the autoshop. Total repair estimate: $5,000. Vehicle ACV: $39,430.',
        primaryAction: 'Accept',
        secondaryAction: 'Decline',
      } : {
        summary: 'Missing repair costs. Call autoshop to obtain repair details.',
        reasoning: 'Missing repair costs. Call autoshop to obtain repair details.',
        primaryAction: 'Call Autoshop',
        secondaryAction: 'Decline',
      },
      'subrogation': {
        summary: 'Waiting for 3rd party response to demand packet',
        reasoning: 'Demand packet sent.',
        primaryAction: 'Accept',
        secondaryAction: 'Decline',
      },
    };

    return data[tab] || data['intake'];
  }
}
