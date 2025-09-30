import { Component } from '@angular/core';
import {  IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, 
          IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,
          IonAccordion, IonAccordionGroup, IonItem, IonLabel,
          IonAlert, IonButton, IonList, IonProgressBar
          , IonItemDivider, IonItemGroup 
} from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';

import { addIcons } from 'ionicons';
import { logoIonic } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, ExploreContainerComponent, IonIcon,
            IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,
            IonAccordion, IonAccordionGroup, IonItem, IonLabel,
            IonAlert, IonButton, IonList, IonProgressBar,
            IonItemDivider, IonItemGroup 

  ],
})
export class Tab1Page {
  public alertButtons = ['Enviar'];
  public alertInputs = [
    {
      placeholder: 'Nombre',
    },
    {
      placeholder: 'Correo',
    },
    {
      type: 'textarea',
      placeholder: 'Mensaje',
    },
  ];
  constructor() {
    addIcons({ logoIonic });
    
  }
}
