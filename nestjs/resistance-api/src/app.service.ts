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
}
