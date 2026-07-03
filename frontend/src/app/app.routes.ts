import { Routes } from '@angular/router';

import { Conferencias } from './features/conferencias/conferencias';
import { Nuevaconferencia } from './features/conferencias/nuevaconferencia/nuevaconferencia';
import { Editarconferencia } from './features/conferencias/editarconferencia/editarconferencia';
import { Verasistentes } from './features/conferencias/verasistentes/verasistentes';

import { Asistentes } from './features/asistentes/asistentes';
import { Nuevoasistente } from './features/asistentes/nuevoasistente/nuevoasistente';
import { Editarasistente } from './features/asistentes/editarasistente/editarasistente';

import { Inscripciones } from './features/inscripciones/inscripciones';
import { Nuevainscripcion } from './features/inscripciones/nuevainscripcion/nuevainscripcion';
import { Editarinscripcion } from './features/inscripciones/editarinscripcion/editarinscripcion';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'conferencias',
    pathMatch: 'full',
  },

  {
    path: 'conferencias',
    component: Conferencias,
  },

  {
    path: 'conferencias/nueva',
    component: Nuevaconferencia,
  },

  {
    path: 'conferencias/editar/:id',
    component: Editarconferencia,
  },

  {
    path: 'conferencias/asistentes/:id',
    component: Verasistentes,
  },

  {
    path: 'asistentes',
    component: Asistentes,
  },

  {
    path: 'asistentes/nuevo',
    component: Nuevoasistente,
  },

  {
    path: 'asistentes/editar/:id',
    component: Editarasistente,
  },

  {
    path: 'inscripciones',
    component: Inscripciones,
  },

  {
    path: 'inscripciones/nueva',
    component: Nuevainscripcion,
  },

  {
    path: 'inscripciones/editar/:id',
    component: Editarinscripcion,
  },
  {
    path: '**',
    redirectTo: 'conferencias',
  }

];