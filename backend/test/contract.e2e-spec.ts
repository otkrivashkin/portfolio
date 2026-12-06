import { Controller, Get, INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('API contract: GET /api/health', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue({})
      .compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('200 with exact body and JSON content type', async () => {
    const res = await request(app.getHttpServer()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/^application\/json/);
    expect(res.body).toEqual({ status: 'ok' });
    expect(Object.keys(res.body)).toEqual(['status']);
  });

  it('does not require authentication', async () => {
    const res = await request(app.getHttpServer()).get('/api/health');
    expect(res.status).toBe(200);
  });

  it('does not touch the database (liveness only)', async () => {
    // PrismaService is overridden with an empty object; any DB call would throw.
    const res = await request(app.getHttpServer()).get('/api/health');
    expect(res.status).toBe(200);
  });

  it('is not served without the /api prefix (404 default body)', async () => {
    const res = await request(app.getHttpServer()).get('/health');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      statusCode: 404,
      message: 'Cannot GET /health',
      error: 'Not Found',
    });
  });

  it('has no version prefix (/api/v1/health is 404)', async () => {
    const res = await request(app.getHttpServer()).get('/api/v1/health');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      statusCode: 404,
      message: 'Cannot GET /api/v1/health',
      error: 'Not Found',
    });
  });

  it.each(['post', 'put', 'patch', 'delete'] as const)(
    '%s /api/health returns the default 404 body',
    async (method) => {
      const res = await request(app.getHttpServer())[method]('/api/health');
      expect(res.status).toBe(404);
      expect(res.body).toEqual({
        statusCode: 404,
        message: `Cannot ${method.toUpperCase()} /api/health`,
        error: 'Not Found',
      });
    },
  );

  it('unknown path under /api returns the default 404 body', async () => {
    const res = await request(app.getHttpServer()).get('/api/does/not/exist');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      statusCode: 404,
      message: 'Cannot GET /api/does/not/exist',
      error: 'Not Found',
    });
  });

  it('404 body has only statusCode, message, error', async () => {
    const res = await request(app.getHttpServer()).get('/api/nope');
    expect(Object.keys(res.body).sort()).toEqual([
      'error',
      'message',
      'statusCode',
    ]);
  });

  it('no /api/examples CRUD endpoints exist in phase 1', async () => {
    const res = await request(app.getHttpServer()).get('/api/examples');
    expect(res.status).toBe(404);
  });
});

@Controller('boom')
class BoomController {
  @Get()
  boom(): never {
    throw new Error('secret internal detail');
  }
}

describe('API contract: unexpected exception (500 default body)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [BoomController],
    }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
    // keep test output quiet
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterAll(async () => {
    jest.restoreAllMocks();
    await app.close();
  });

  it('returns {statusCode:500,message:"Internal server error"} without leaking details', async () => {
    const res = await request(app.getHttpServer()).get('/api/boom');
    expect(res.status).toBe(500);
    expect(res.body).toEqual({
      statusCode: 500,
      message: 'Internal server error',
    });
    expect(JSON.stringify(res.body)).not.toContain('secret');
  });
});
