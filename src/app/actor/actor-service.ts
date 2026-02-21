import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IActor } from '../Interface/PeliculaInterface';

const ACTORS: IActor[] = [
  { id: 1, nombre: 'Brad Pitt', fechaNacimiento: '26/05/1998', imagen: 'http://apicodersnet.runasp.net/actores/fd4ccb91-e5e9-4145-92c5-87825a46bc48.jpg', nacionalidad: 'Ecuatoriana' },
  { id: 2, nombre: 'Caterva', fechaNacimiento: '26/05/1998', imagen: 'http://apicodersnet.runasp.net/actores/fd4ccb91-e5e9-4145-92c5-87825a46bc48.jpg', nacionalidad: 'Ecuatoriana' },
  { id: 3, nombre: 'Carlos Escalante', fechaNacimiento: '26/05/1998', imagen: 'http://apicodersnet.runasp.net/actores/fd4ccb91-e5e9-4145-92c5-87825a46bc48.jpg', nacionalidad: 'Ecuatoriana' },
  { id: 4, nombre: 'Federico', fechaNacimiento: '26/05/1998', imagen: 'http://apicodersnet.runasp.net/actores/fd4ccb91-e5e9-4145-92c5-87825a46bc48.jpg', nacionalidad: 'Ecuatoriana' },
];

@Injectable({ providedIn: 'root' })
export class ActorService {
  getActors(): Observable<IActor[]> {
    return of(ACTORS);
  }
}
