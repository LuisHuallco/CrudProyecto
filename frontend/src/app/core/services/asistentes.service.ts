import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IAsistente } from '../interfaces/IAsistente';

@Injectable({
  providedIn: 'root'
})
export class AsistentesService {

  private http = inject(HttpClient);
  private api = 'http://localhost:3000/asistentes';

  getAsistentes(): Observable<IAsistente[]> {
    return this.http.get<IAsistente[]>(this.api);
  }

  getAsistente(id: number): Observable<IAsistente> {
    return this.http.get<IAsistente>(`${this.api}/${id}`);
  }

  crear(asistente: IAsistente) {
    return this.http.post(this.api, asistente);
  }

  actualizar(id: number, asistente: IAsistente) {
    return this.http.patch(`${this.api}/${id}`, asistente);
  }

  eliminar(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

}