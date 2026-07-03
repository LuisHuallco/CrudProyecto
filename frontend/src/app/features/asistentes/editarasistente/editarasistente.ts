import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AsistentesService } from '../../../core/services/asistentes.service';
import { IAsistente } from '../../../core/interfaces/IAsistente';

@Component({
  selector: 'app-editarasistente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editarasistente.html',
  styleUrl: './editarasistente.css'
})
export class Editarasistente implements OnInit {

  asistente: IAsistente = {
    asistente_id: 0,
    nombre: '',
    apellido: '',
    correo: '',
    telefono: ''
  };

  constructor(
    private asistentesService: AsistentesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.asistentesService.getAsistente(id).subscribe(data => {

      this.asistente = data;

    });

  }

  actualizar() {

    this.asistentesService.actualizar(
      this.asistente.asistente_id!,
      this.asistente
    ).subscribe(() => {

      this.router.navigate(['/asistentes']);

    });

  }

  cancelar() {

    this.router.navigate(['/asistentes']);

  }

}