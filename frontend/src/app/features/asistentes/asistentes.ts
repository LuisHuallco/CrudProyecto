import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { AsistentesService } from '../../core/services/asistentes.service';
import { IAsistente } from '../../core/interfaces/IAsistente';

@Component({
  selector: 'app-asistentes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './asistentes.html',
  styleUrl: './asistentes.css'
})
export class Asistentes implements OnInit {

  private asistentesService = inject(AsistentesService);
  private detector = inject(ChangeDetectorRef);

  asistentes: IAsistente[] = [];

  ngOnInit(): void {
    this.cargarAsistentes();
  }

  cargarAsistentes() {

    this.asistentesService.getAsistentes().subscribe({

      next: (data) => {

        this.asistentes = data;
        this.detector.detectChanges();

      },

      error: (error) => {

        console.error(error);

      }

    });

  }

  eliminar(id: number) {

    if (confirm('¿Está seguro de eliminar este asistente?')) {

      this.asistentesService.eliminar(id).subscribe(() => {

        this.cargarAsistentes();
        this.detector.detectChanges();

      });

    }

  }

}