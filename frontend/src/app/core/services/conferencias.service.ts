import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IConferencia } from '../interfaces/IConferencia';
@Injectable({
  providedIn: 'root'
})
export class ConferenciasService {

  private http = inject(HttpClient);
  private api = 'http://localhost:3000/conferencias';

  getConferencias(): Observable<IConferencia[]> {
    return this.http.get<IConferencia[]>(this.api);
  }

  getConferencia(id: number): Observable<IConferencia> {
    return this.http.get<IConferencia>(`${this.api}/${id}`);
  }

  crear(conferencia: IConferencia) {
    return this.http.post(this.api, conferencia);
  }

  actualizar(id: number, conferencia: IConferencia) {
    return this.http.patch(`${this.api}/${id}`, conferencia);
  }

  eliminar(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
  obtenerAsistentes(id: number) {
  return this.http.get<any[]>(`${this.api}/${id}/asistentes`);
}
}