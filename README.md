# AiQuip

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.0.0.

## Documentación

- **[Manual de Usuario del sistema aiQuip](docs/Manual_Usuario_aiQuip.pdf)** — guía completa de uso por módulos (inventario, explotación, mantenimiento y reparaciones, balance y reportes), con el flujo de vida del equipo, pasos por pantalla y solución de problemas frecuentes. Versión editable en Word: [docs/Manual_Usuario_aiQuip.docx](docs/Manual_Usuario_aiQuip.docx).
- **[Pautas de Arquitectura del sistema aiQuip](docs/Pautas_Arquitectura_aiQuip.pdf)** — pautas a nivel de programación para nuevos sistemas con la misma tecnología y estructura: niveles de carpetas por módulo y estructura general de implementación (Angular 17 + Material + Apollo). Versión editable en Word: [docs/Pautas_Arquitectura_aiQuip.docx](docs/Pautas_Arquitectura_aiQuip.docx).


## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

# Upload file

## Valores de entrada

- showText: boolean -> Con este valor definimos si queremos ver el texto del componente. Por defecto **true**.
- multiple: boolean -> Nos permite realizar carga de múltiples archivos. Por defecto **false**.
- allowedFormats: string[] -> Definimos los formatos que pueden ser leídos por el componente. Por defecto **image/jpeg**, **image/png**., **.application/pdf**.
- initialValue: {name: string, url: any, type:string} -> La url es string, pero se puso any por comodidad. Nos permite definir un valor inicial para nuestro componente. Esto lo pueden usar en el editar.

## Como obtengo un valor

Para esto debes usar el service. El upload service posee un Behavior Subject para la transferencia de información entre servicios. Este nos permite acceder a todos los archivos que han sido subidos por el usuario. Este subject solo almacenará el último listado de archivos, por lo que si borra o añade uno nuevo, siempre verá reflejado el último estado.

Además posee dos métodos que le permiten subir un archivo o dado un id, descargarlos. El primero le sirve para el crear y el editar, mientras que el segundo funciona cuando quieren ver datos que ya existen en la nube.

Ojo, el downloadFile devuelve un Base64.

### Este es el codigo

```ts
async uploadMultipleFiles() {
const uploadPromise: any[] = [];
for (const file of this.getFiles()) {
    uploadPromise.push(firstValueFrom(this.uploadService.uploadFile(file)));
}
return (await Promise.all(uploadPromise)).map((data) => data.id);
}

async uploadOneFile() {
return (
    await lastValueFrom(this.uploadService.uploadFile(this.getFiles()[0]))
).id;
}
```

Cuando necesiten subir un archivo o varios, deben usar uno de esos dos códigos. Como la llamada es a un servicio de apollo, necesitamos hacer una suscripción; pero en este caso usaremos **lastValueFrom** que convierte los observables en promesa. De esta forma podemos seguir el flujo de trabajo sin problemas.

El valor que retornan ambos es un id representando el objeto guardado. 

En su base de datos deben almacenar dicho id para su posterior uso. El id es un **UUID** similar a los identificadores que usamos en todo el proyecto.

# !TODO
- Agregar el eliminar