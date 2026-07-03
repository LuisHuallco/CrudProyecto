import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ConferenciasService } from '../../../core/services/conferencias.service';
import { IConferencia } from '../../../core/interfaces/IConferencia';

@Component({
  selector: 'app-editarconferencia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editarconferencia.html',
  styleUrl: './editarconferencia.css'
})
export class Editarconferencia implements OnInit {

  conferencia: IConferencia = {
    conferencia_id: 0,
    nombre: '',
    fecha: '',
    ubicacion: '',
    descripcion: ''
  };

  constructor(
    private conferenciaService: ConferenciasService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.conferenciaService.getConferencia(id).subscribe(data => {
      this.conferencia = data;
    });

  }

  actualizar() {

    this.conferenciaService.actualizar(
      this.conferencia.conferencia_id!,
      this.conferencia
    ).subscribe(() => {

      this.router.navigate(['/conferencias']);

    });

  }

  cancelar() {

    this.router.navigate(['/conferencias']);

  }

}