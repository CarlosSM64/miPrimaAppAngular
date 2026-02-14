import { Component, inject, OnInit } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import { PeliculaService } from '../../pelicula-service';
import { ICrearPelicula, IGenero } from '../../Interface/PeliculaInterface';
import { MatAnchor } from "@angular/material/button";

@Component({
  selector: 'app-crearpelicula',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, ReactiveFormsModule, MatAnchor],
  templateUrl: './crearpelicula.html',
  styleUrl: './crearpelicula.css',
})
export class Crearpelicula implements OnInit{
serviceGenero = inject(PeliculaService)
listaGenero!: IGenero[];

formBuilder = inject(FormBuilder);
form = this.formBuilder.group({
  nombre: [''],
  poster: [''],
  idGenero: 0,
  trailer: [''],
  descripcion: ['']
})

ngOnInit(): void {
  this.obtenerGenero();
}

obtenerGenero() {
  this.serviceGenero.obtenerGenero().subscribe(data =>{
    console.log(data)
    this.listaGenero=data;
  })
}

guardar(){
  console.log("Valores Guardados");
  console.log(this.form.value);
  let pelicula: ICrearPelicula = {
    descripcion: this.form.value.descripcion ?? '',
    idGenero: this.form.value.idGenero ?? 0,
    nombre: this.form.value.nombre ?? '',
    poster: this.form.value.poster ?? '',
    trailer: this.form.value.trailer ?? '',
  }
  this.serviceGenero.GuardarPelicula(pelicula).subscribe(data =>{
    console.log(data);
  });
}
}
