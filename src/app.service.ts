import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getHello() {
    const configValue = this.configService.get('environment');

    return {
      data: [{ id: 1 }, { id: 2 }, { id: 3 }],
      meta: {
        total: 3,
        page: 1,
        limit: 10,
      },
    };
  }
}
