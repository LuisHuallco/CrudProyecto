import { Test, TestingModule } from '@nestjs/testing';
import { ConferenciasController } from './conferencias.controller';
import { ConferenciasService } from './conferencias.service';

describe('ConferenciasController', () => {
  let controller: ConferenciasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConferenciasController],
      providers: [ConferenciasService],
    }).compile();

    controller = module.get<ConferenciasController>(ConferenciasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
