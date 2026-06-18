import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './modules/shared/components/nav-bar/nav-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { AiAssistant } from './modules/shared/components/ai-assistant/ai-assistant';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavBar, MatSidenavModule, AiAssistant],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isNavbarCollapsed = false;
}
