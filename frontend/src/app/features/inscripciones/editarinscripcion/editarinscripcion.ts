import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { InscripcionesService } from '../../../core/services/inscripciones.service';
import { ConferenciasService } from '../../../core/services/conferencias.service';
import { AsistentesService } from '../../../core/services/asistentes.service';

import { IInscripcion } from '../../../core/interfaces/IInscripcion';
import { IConferencia } from '../../../core/interfaces/IConferencia';
import { IAsistente } from '../../../core/interfaces/IAsistente';

@Component({
  selector: 'app-editarinscripcion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editarinscripcion.html',
  styleUrl: './editarinscripcion.css'
})
export class Editarinscripcion implements OnInit {

  id!: number;

  inscripcion: IInscripcion = {
    conferencia_id: 0,
    asistente_id: 0
  };

  conferencias: IConferencia[] = [];
  asistentes: IAsistente[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private inscripcionesService: InscripcionesService,
    private conferenciasService: ConferenciasService,
    private asistentesService: AsistentesService
  ) {}

  ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.conferenciasService.getConferencias().subscribe(data => {
      this.conferencias = data;
    });

    this.asistentesService.getAsistentes().subscribe(data => {
      this.asistentes = data;
    });

    this.inscripcionesService.getInscripcion(this.id).subscribe(data => {
      this.inscripcion = data;
    });

  }

  actualizar() {

    this.inscripcionesService.actualizar(this.id, this.inscripcion).subscribe(() => {

      this.router.navigate(['/inscripciones']);

    });

  }

  cancelar() {

    this.router.navigate(['/inscripciones']);

  }

}