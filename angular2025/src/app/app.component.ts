import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MiComponentePersona } from './personas/personas.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MiComponentePersona],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular2025';
}
