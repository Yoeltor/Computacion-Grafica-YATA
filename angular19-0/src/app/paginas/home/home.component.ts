import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  items: MenuItem[] = [];

  ngOnInit() {
    this.items = [
      { label: 'Inicio', icon: 'pi pi-home' },
      { label: 'Características', icon: 'pi pi-star' },
      { 
        label: 'Proyectos', icon: 'pi pi-briefcase',
        items: [
          { label: 'Desarrollo a la medida' },
          { label: 'Desarrollo móvil' },
          { label: 'Soporte a aplicaciones' }
        ]
      },
      { label: 'Contacto', icon: 'pi pi-envelope' }
    ];
  }
}
