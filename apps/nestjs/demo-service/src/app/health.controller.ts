import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'demo-service',
      timestamp: new Date().toISOString(),
    };
  }
}
