export interface IPelicula {
  id: number;
  nombre: string;
  poster: string;
  duracion: string;
  descripcion: string;
}

export interface IGenero{
    idGenero?: number;
    nombre?: string;
}

export interface IGeneroResponse{
    idGenero?: number;
    mensaje?: string;
}

export interface IActor{
    id: number;
    nombre: string;
    imagen: string;
    fechaNacimiento: string;
    nacionalidad: string;
}

export interface ICrearPelicula {
    nombre:      string;
    poster:      string;
    idGenero:    number;
    descripcion: string;
    trailer:     string;
}


export interface ICrearPeliculaResponse {
    idPelicula: number;
    mensaje?: string;
}

export interface IAsignacion {
  id?: number;
  peliculaId: number;
  actorId: number;
  peliculaNombre?: string;
  actorNombre?: string;
}
