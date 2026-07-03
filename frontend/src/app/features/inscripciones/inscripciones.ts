import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { InscripcionesService } from '../../core/services/inscripciones.service';
import { ConferenciasService } from '../../core/services/conferencias.service';
import { AsistentesService } from '../../core/services/asistentes.service';

import { IInscripcion } from '../../core/interfaces/IInscripcion';
import { IConferencia } from '../../core/interfaces/IConferencia';
import { IAsistente } from '../../core/interfaces/IAsistente';

@Component({
  selector: 'app-inscripciones',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inscripciones.html',
  styleUrl: './inscripciones.css'
})
export class Inscripciones implements OnInit {

  private inscripcionesService = inject(InscripcionesService);
  private conferenciasService = inject(ConferenciasService);
  private asistentesService = inject(AsistentesService);
  private detector = inject(ChangeDetectorRef);

  inscripciones: any[] = [];

  conferencias: IConferencia[] = [];
  asistentes: IAsistente[] = [];

  ngOnInit(): void {

    this.cargarConferencias();

  }

  cargarConferencias() {

    this.conferenciasService.getConferencias().subscribe({

      next: (conf) => {

        this.conferencias = conf;

        this.cargarAsistentes();

      }

    });

  }

  cargarAsistentes() {

    this.asistentesService.getAsistentes().subscribe({

      next: (asis) => {

        this.asistentes = asis;

        this.cargarInscripciones();

      }

    });

  }

  cargarInscripciones() {

    this.inscripcionesService.getInscripciones().subscribe({

      next: (data) => {

        this.inscripciones = data.map(inscripcion => {

          const conferencia = this.conferencias.find(
            c => c.conferencia_id === inscripcion.conferencia_id
          );

          const asistente = this.asistentes.find(
            a => a.asistente_id === inscripcion.asistente_id
          );

          return {

            ...inscripcion,

            conferencia: conferencia?.nombre ?? 'Sin conferencia',

            asistente: asistente
              ? `${asistente.nombre} ${asistente.apellido}`
              : 'Sin asistente'

          };

        });

        this.detector.detectChanges();

      },

      error: (error) => {

        console.error(error);

      }

    });

  }

  eliminar(id: number) {

    if (confirm('¿Está seguro de eliminar esta inscripción?')) {

      this.inscripcionesService.eliminar(id).subscribe(() => {

        this.cargarInscripciones();

      });

    }

  }

}