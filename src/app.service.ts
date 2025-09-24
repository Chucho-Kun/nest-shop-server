import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'HOLA MUNDO DE NEST';
  }

  postHello(): string {
    return 'Desde @Post en el service';
  }
}
