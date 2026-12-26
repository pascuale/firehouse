import { Component } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { HouseComponent } from './house-component/house-component';
import { LinksComponent } from './links-component/links-component';

@Component({
  selector: 'app-root',
  imports: [HouseComponent, LinksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'regency';

  firebaseConfig = {
    apiKey: 'AIzaSyCURxQiwUYsjT2aA4BpyoitiJ03R88T8FI',
    authDomain: 'regency-fb88a.firebaseapp.com',
    projectId: 'regency-fb88a',
    storageBucket: 'regency-fb88a.firebasestorage.app',
    messagingSenderId: '29319717109',
    appId: '1:29319717109:web:ee380c7c3b7199896665bc',
  };

  // Initialize Firebase
  app = initializeApp(this.firebaseConfig);
}
