import { Component } from '@angular/core';
import { 
  ActionSheetController,
  AlertController,
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonIcon,
  IonFab,
  IonFabButton,
  ToastController 
} from '@ionic/angular/standalone';
import { NgFor } from '@angular/common';
import { addIcons } from 'ionicons';
import { 
  cubeOutline, 
  rocketOutline, 
  codeSlashOutline, 
  serverOutline,
  documentTextOutline,
  constructOutline,
  add
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonCard, 
    IonCardContent, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardSubtitle, 
    IonList, 
    IonListHeader, 
    IonItem, 
    IonLabel, 
    IonIcon, 
    IonFab, 
    IonFabButton,
    NgFor
  ],
})
export class HomePage {
  features = [
    {
      title: 'Ionic & Angular',
      description: 'Built with the latest Ionic and Angular frameworks',
      icon: 'cube-outline',
      color: 'primary'
    },
    {
      title: 'Docker Integration',
      description: 'Complete containerized development environment',
      icon: 'server-outline',
      color: 'secondary'
    },
    {
      title: 'CI/CD Pipeline',
      description: 'Automated build and deployment with Fastlane',
      icon: 'rocket-outline',
      color: 'tertiary'
    },
    {
      title: 'Best Practices',
      description: 'Following industry best practices for mobile development',
      icon: 'code-slash-outline',
      color: 'success'
    },
    {
      title: 'Documentation',
      description: 'Comprehensive documentation for reference',
      icon: 'document-text-outline',
      color: 'warning'
    }
  ];

  constructor(
    private actionSheetCtrl: ActionSheetController,
    private alertController: AlertController,
    private toastController: ToastController
  ) {
    // Add icons to be used in the app
    addIcons({ 
      'cube-outline': cubeOutline, 
      'rocket-outline': rocketOutline, 
      'code-slash-outline': codeSlashOutline, 
      'server-outline': serverOutline,
      'document-text-outline': documentTextOutline,
      'construct-outline': constructOutline,
      'add': add
    });
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Actions',
      buttons: [
        {
          text: 'Show App Info',
          icon: 'information-circle',
          handler: () => {
            this.showAppInfo();
          },
        },
        {
          text: 'Show Docker Setup',
          icon: 'server',
          handler: () => {
            this.showDockerSetup();
          },
        },
        {
          text: 'Cancel',
          icon: 'close',
          role: 'cancel',
        },
      ],
    });

    await actionSheet.present();
  }

  async showAppInfo() {
    const alert = await this.alertController.create({
      header: 'Ionic Reference App',
      subHeader: 'Version 1.0.0',
      message: 'This application demonstrates best practices for Ionic Angular development with Docker integration.',
      buttons: ['OK'],
    });

    await alert.present();
  }

  async showDockerSetup() {
    const toast = await this.toastController.create({
      message: 'Docker environment is properly configured and running!',
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });

    await toast.present();
  }
}
