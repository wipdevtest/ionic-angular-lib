import { Component, OnInit } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonSpinner,
  ToastController
} from '@ionic/angular/standalone';
import { HttpClient } from '@angular/common/http';
import { addIcons } from 'ionicons';
import { bulbOutline, refreshOutline } from 'ionicons/icons';
import { NgIf } from '@angular/common';

/**
 * This component demonstrates how to integrate with the NGM-Dev MCP server
 * It makes requests to the MCP server for AI-assisted features
 */
@Component({
  selector: 'app-mcp-example',
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>MCP Integration Example</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-header>
          <ion-card-title>
            <ion-icon name="bulb-outline"></ion-icon>
            MCP Server Integration
          </ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <p>This is an example of how to use the NGM-Dev MCP server from your Angular components.</p>
          <p>The MCP server provides AI-assisted features to enhance your development experience.</p>
          
          <div *ngIf="isLoading" class="ion-text-center ion-padding">
            <ion-spinner></ion-spinner>
            <p>Fetching data from MCP server...</p>
          </div>
          
          <div *ngIf="mcpResponse && !isLoading" class="mcp-response">
            <h3>MCP Response:</h3>
            <pre>{{ mcpResponse }}</pre>
          </div>
          
          <ion-button expand="block" (click)="queryMcpServer()" [disabled]="isLoading">
            <ion-icon name="refresh-outline" slot="start"></ion-icon>
            Query MCP Server
          </ion-button>
        </ion-card-content>
      </ion-card>
    </ion-content>
  `,
  styles: [`
    .mcp-response {
      background: #f8f8f8;
      border-radius: 8px;
      padding: 15px;
      margin: 15px 0;
      font-family: monospace;
    }
    
    pre {
      white-space: pre-wrap;
      word-break: break-word;
    }
  `],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonSpinner,
    NgIf
  ],
  standalone: true
})
export class McpExampleComponent implements OnInit {
  isLoading = false;
  mcpResponse: string | null = null;
  
  // Inject HttpClient to make requests to the MCP server
  constructor(
    private http: HttpClient,
    private toastController: ToastController
  ) {
    // Register the icons we'll use
    addIcons({
      'bulb-outline': bulbOutline,
      'refresh-outline': refreshOutline
    });
  }
  
  ngOnInit() {
    // Check if MCP server is running when component initializes
    this.checkMcpServerStatus();
  }
  
  /**
   * Check if the MCP server is running
   */
  checkMcpServerStatus() {
    // MCP servers typically run on localhost
    // The specific port will depend on your MCP configuration
    // For @ngm-dev/cli it's usually port 3333
    this.http.get('http://localhost:3333/health', { responseType: 'text' })
      .subscribe({
        next: (response) => {
          console.log('MCP server is running:', response);
          this.presentToast('Connected to MCP server', 'success');
        },
        error: (error) => {
          console.error('MCP server is not running:', error);
          this.presentToast('Failed to connect to MCP server. Make sure to run ./start-mcp-server.sh first.', 'danger');
        }
      });
  }
  
  /**
   * Send a request to the MCP server
   */
  queryMcpServer() {
    this.isLoading = true;
    
    // Example request to the MCP server
    // The specific endpoint and payload will depend on your MCP configuration
    const payload = {
      prompt: "Generate a simple Ionic component",
      context: {
        projectType: "ionic-angular"
      }
    };
    
    this.http.post('http://localhost:3333/api/generate', payload)
      .subscribe({
        next: (response: any) => {
          this.mcpResponse = JSON.stringify(response, null, 2);
          this.isLoading = false;
          this.presentToast('Successfully received response from MCP server', 'success');
        },
        error: (error) => {
          console.error('Error querying MCP server:', error);
          this.mcpResponse = JSON.stringify(error, null, 2);
          this.isLoading = false;
          this.presentToast('Failed to query MCP server', 'danger');
        }
      });
  }
  
  /**
   * Display a toast message
   */
  async presentToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: 'bottom',
      color
    });
    
    await toast.present();
  }
}
