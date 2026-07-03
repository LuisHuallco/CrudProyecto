import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ConferenciasService } from '../../../core/services/conferencias.service';
import { IConferencia } from '../../../core/interfaces/IConferencia';

@Component({
  selector: 'app-nuevaconferencia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nuevaconferencia.html',
  styleUrl: './nuevaconferencia.css'
})
export class Nuevaconferencia {

  conferencia: IConferencia = {
    nombre: '',
    fecha: '',
    ubicacion: '',
    descripcion: ''
  };

  constructor(
    private conferenciaService: ConferenciasService,
    private router: Router
  ) {}

  guardar() {
    this.conferenciaService.crear(this.conferencia).subscribe(() => {
      this.router.navigate(['/conferencias']);
    });
  }
  cancelar() {
  this.router.navigate(['/conferencias']);
}
}