import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get(`health`)
  getHealth(): any {
    return this.appService.getHealth();
  }
  @Post(`registro/alumnos`)
  postRegistroAlumnos(): any {
    return this.appService.postRegistroAlumnos();
  }
  @Get(`usuario/:id`)
  getUsuario(@Param(`id`) id: string): any {
    return this.appService.getUsuario(id);
  }
  @Get(`ordenes`)
  getOrdenes(@Query(`estado`) estado: string,
  @Query(`pagado`)pagado: string): any {
    return this.appService.getOrdenes(estado,pagado);
  }
  @Post(`crear/perfil`)
  crearPerfil(
    @Body()Body:
    {nombre:string, apellido: string, edad: number}):any{
    return this.appService.crearPerfil(Body);
  }
  @Post(`modificar/perfil/:id`)
  modificarPerfil(
    @Param(`id`)id:string,
    @Body()Body:
    {nombre:string, apellido: string, edad: number}):any{
    return this.appService.modificarPerfil(Body, id);
  }
  @Patch(`modificar-edad/perfil/:id`)
  modificarEdadPerfil(
    @Param(`id`)id:string,
    @Body()Body:
    {edad: number}):any{
    return this.appService.modificarPerfil(Body, id);
  }
  @Delete(`borrar/perfil/:id`)
  borrarPerfil(
    @Param(`id`)id:string):any{
    return this.appService.borrarPerfil(id);
  }
}
