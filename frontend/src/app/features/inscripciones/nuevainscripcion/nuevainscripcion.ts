import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { InscripcionesService } from '../../../core/services/inscripciones.service';
import { ConferenciasService } from '../../../core/services/conferencias.service';
import { AsistentesService } from '../../../core/services/asistentes.service';

import { IInscripcion } from '../../../core/interfaces/IInscripcion';
import { IConferencia } from '../../../core/interfaces/IConferencia';
import { IAsistente } from '../../../core/interfaces/IAsistente';

@Component({
  selector: 'app-nuevainscripcion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nuevainscripcion.html',
  styleUrl: './nuevainscripcion.css'
})
export class Nuevainscripcion implements OnInit {

  inscripcion: IInscripcion = {
    conferencia_id: 0,
    asistente_id: 0
  };

  conferencias: IConferencia[] = [];
  asistentes: IAsistente[] = [];

  constructor(
    private inscripcionesService: InscripcionesService,
    private conferenciasService: ConferenciasService,
    private asistentesService: AsistentesService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.conferenciasService.getConferencias().subscribe(data => {
      this.conferencias = data;
    });

    this.asistentesService.getAsistentes().subscribe(data => {
      this.asistentes = data;
    });

  }

  guardar() {

    this.inscripcionesService.crear(this.inscripcion).subscribe(() => {

      this.router.navigate(['/inscripciones']);

    });

  }

  cancelar() {

    this.router.navigate(['/inscripciones']);

  }

}