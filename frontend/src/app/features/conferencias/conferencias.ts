import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ConferenciasService } from '../../core/services/conferencias.service';
import { IConferencia } from '../../core/interfaces/IConferencia';

@Component({
  selector: 'app-conferencias',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './conferencias.html',
  styleUrl: './conferencias.css'
})
export class Conferencias implements OnInit {

  private conferenciaService = inject(ConferenciasService);
  private detector = inject(ChangeDetectorRef);

  conferencias: IConferencia[] = [];

  ngOnInit(): void {
    this.cargarConferencias();
  }

  cargarConferencias() {
    this.conferenciaService.getConferencias().subscribe({
      next: (data) => {
        this.conferencias = data;
        this.detector.detectChanges();
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  eliminar(id: number) {

    if (confirm('¿Está seguro de eliminar esta conferencia?')) {

      this.conferenciaService.eliminar(id).subscribe(() => {

        this.cargarConferencias();
        this.detector.detectChanges();

      });

    }

  }

}