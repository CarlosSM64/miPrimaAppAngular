import { Component } from '@angular/core';
import { IActor, IAsignacion, IPelicula } from '../../Interface/PeliculaInterface';
import { PeliculaService } from '../../pelicula-service';
import { ActorService } from '../actor-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-asignaractor',
  imports: [CommonModule, FormsModule],
  templateUrl: './asignaractor.html',
  styleUrl: './asignaractor.css',
})
export class Asignaractor {
   peliculas: IPelicula[] = [];
    actores: IActor[] = [];
    asignaciones: IAsignacion[] = [];
    model: { peliculaId: number | null; actorId: number | null } = { peliculaId: null, actorId: null };
  
    constructor(private peliculaService: PeliculaService, private actorService: ActorService) {
      this.loadPeliculas();
      this.loadActores();
    }
  
    loadPeliculas() {
      this.peliculaService.ObtenerPeliculas().subscribe((res) => (this.peliculas = res));
    }
  
    loadActores() {
      this.actorService.getActors().subscribe((res) => (this.actores = res));
    }
  
    guardar(form: any) {
      if (!this.model.peliculaId || !this.model.actorId) {
        form.control.markAllAsTouched();
        return;
      }
  
      const pelicula = this.peliculas.find((p) => p.id === +this.model.peliculaId!);
      const actor = this.actores.find((a) => a.id === +this.model.actorId!);
  
      const nueva: IAsignacion = {
        id: this.asignaciones.length ? Math.max(...this.asignaciones.map((a) => a.id || 0)) + 1 : 1,
        peliculaId: +this.model.peliculaId!,
        actorId: +this.model.actorId!,
        peliculaNombre: pelicula?.nombre,
        actorNombre: actor?.nombre,
      };
  
      this.asignaciones.push(nueva);
      form.resetForm();
      this.model = { peliculaId: null, actorId: null };
    }
}
