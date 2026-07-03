import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, RouterOutlet],
  template: `
    <app-header></app-header>

    <div class="container mt-4">
      <router-outlet></router-outlet>
    </div>
  `
})
export class App {}