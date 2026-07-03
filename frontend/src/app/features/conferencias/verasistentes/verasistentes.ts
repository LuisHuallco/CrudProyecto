import { Component, OnInit, inject, ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { ConferenciasService } from '../../../core/services/conferencias.service';

@Component({
  selector: 'app-verasistentes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './verasistentes.html',
  styleUrl: './verasistentes.css'
})
export class Verasistentes implements OnInit {

  private conferenciaService = inject(ConferenciasService);
  private route = inject(ActivatedRoute);
  private detector = inject(ChangeDetectorRef);

  asistentes: any[] = [];

 ngOnInit(): void {

  const id = Number(this.route.snapshot.paramMap.get('id'));

  console.log('ID recibido:', id);

  this.conferenciaService.obtenerAsistentes(id).subscribe({

    next: (data) => {
      console.log('Datos recibidos:', data);
      this.asistentes = data;
        this.detector.detectChanges();
    },

    error: (err) => {
      console.error('Error:', err);
    }

  });

}

}