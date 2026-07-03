import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { IInscripcion } from '../interfaces/IInscripcion';

@Injectable({
  providedIn: 'root'
})
export class InscripcionesService {

  private http = inject(HttpClient);

  private api = 'http://localhost:3000/inscripciones';

  getInscripciones(): Observable<IInscripcion[]> {

    return this.http.get<IInscripcion[]>(this.api);

  }

  getInscripcion(id:number): Observable<IInscripcion>{

    return this.http.get<IInscripcion>(`${this.api}/${id}`);

  }

  crear(inscripcion:IInscripcion){

    return this.http.post(this.api,inscripcion);

  }

  actualizar(id:number,inscripcion:IInscripcion){

    return this.http.patch(`${this.api}/${id}`,inscripcion);

  }

  eliminar(id:number){

    return this.http.delete(`${this.api}/${id}`);

  }

}