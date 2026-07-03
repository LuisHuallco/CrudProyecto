import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AsistentesService } from '../../../core/services/asistentes.service';
import { IAsistente } from '../../../core/interfaces/IAsistente';

@Component({
  selector: 'app-nuevoasistente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nuevoasistente.html',
  styleUrl: './nuevoasistente.css'
})
export class Nuevoasistente {

  asistente: IAsistente = {
    nombre: '',
    apellido: '',
    correo: '',
    telefono: ''
  };

  constructor(
    private asistentesService: AsistentesService,
    private router: Router
  ) {}

  guardar() {

    this.asistentesService.crear(this.asistente).subscribe(() => {

      this.router.navigate(['/asistentes']);

    });

  }

  cancelar() {

    this.router.navigate(['/asistentes']);

  }

}