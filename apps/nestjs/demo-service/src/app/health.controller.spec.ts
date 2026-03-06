import { Test, TestingModule } from '@nestjs/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should return service status', () => {
    const result = controller.check();

    expect(result.status).toBe('ok');
    expect(result.service).toBe('demo-service');
    expect(result.timestamp).toBeDefined();
  });
});
