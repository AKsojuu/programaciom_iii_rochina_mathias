import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World Mathikaze!';
  }
  getHealth(): any{
    return {
      service: `resistance api`,
      autor: `Mathias Rochina`,
      version:`0.0.1`
    };
  }
  postRegistroAlumnos(): any{
    return {
      service: `Koyi`,
      autor: `Mathias Rochina`,
      carrera:`Piloto`
    };
  }
  getUsuario(id: string): any{
    return {
      id: id,
      nombre: `Koyi con ID`,
      apellido: `kabuto`,
      carrera:`Piloto`
    };
  }
  getOrdenes(estado: string, pagado: string): any{
    return {
      estado: estado,
      pagado: pagado
    };
  }
  crearPerfil(data: any):any{
    return {
      mensaje: "Registro incluido",
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad
    };
  }
  modificarPerfil(data: any, id: string):any{
    return {
      mensaje: "Registro Modificadoa",
      id: id,
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad
    };
  }
  modificarEdadPerfil(data: any, id: string):any{
    return {
      mensaje: "Registro Modificadoa",
      id: id,
      nombre: "Samuel",
      apellido: "Jackson",
      edad: data.edad
    };
  }
  borrarPerfil(id: string):any{
    return {
      mensaje: "Registro Eliminado Exitosamente",
      id: id,
      nombre: "Samuel",
      apellido: "Jackson",
      edad: 70
    };
  }
}