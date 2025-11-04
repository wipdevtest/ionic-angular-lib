import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { bulbOutline, arrowForwardOutline } from 'ionicons/icons';

/**
 * A card component to be added to the home page that demonstrates MCP features
 */
@Component({
  selector: 'app-home-mcp-card',
  template: `
    <ion-card>
      <ion-card-header>
        <ion-card-title>
          <ion-icon name="bulb-outline"></ion-icon>
          MCP Integration
        </ion-card-title>
        <ion-card-subtitle>AI-assisted development</ion-card-subtitle>
      </ion-card-header>
      <ion-card-content>
        <p>This application includes a Model Context Protocol (MCP) server integration for AI-assisted development.</p>
        <p>MCP allows GitHub Copilot and other AI tools to interact with your codebase in a more intelligent way.</p>
        
        <ion-button expand="block" routerLink="/mcp-example" color="danger">
          View MCP Example
          <ion-icon name="arrow-forward-outline" slot="end"></ion-icon>
        </ion-button>
      </ion-card-content>
    </ion-card>
  `,
  styles: [`
    ion-card {
      margin-top: 20px;
      border-left: 4px solid var(--ion-color-danger);
    }
  `],
  imports: [
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
    RouterLink
  ],
  standalone: true
})
export class HomeMcpCardComponent {
  constructor() {
    // Register the icons we'll use
    addIcons({
      'bulb-outline': bulbOutline,
      'arrow-forward-outline': arrowForwardOutline
    });
  }
}
