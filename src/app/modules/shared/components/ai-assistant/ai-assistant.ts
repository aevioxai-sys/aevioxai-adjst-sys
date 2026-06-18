import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './ai-assistant.html',
  styleUrl: './ai-assistant.css',
})
export class AiAssistant {
  isOpen = signal<boolean>(false);

  toggleChat() {
    this.isOpen.update(val => !val);
  }

  closeChat() {
    this.isOpen.set(false);
  }

  openChat() {
    this.isOpen.set(true);
  }

  suggestions = [
    'Summarize recent claims',
    'Check fraud alerts',
    'Draft agent report'
  ];

  selectSuggestion(suggestion: string) {
    console.log('Selected suggestion:', suggestion);
  }

  onSendMessage(message: string) {
    if (message.trim()) {
      console.log('Sending message:', message);
    }
  }
}
