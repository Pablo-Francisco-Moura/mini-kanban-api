import { BoardsService } from './boards.service';
import { BoardsController } from './boards.controller';
import { BoardColorsController } from './board-colors.controller';
import { Test, TestingModule } from '@nestjs/testing';

describe('BoardsController', () => {
  let controller: BoardsController;
  let boardColorsController: BoardColorsController;
  let boardsService: jest.Mocked<BoardsService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BoardsController, BoardColorsController],
      providers: [
        {
          provide: BoardsService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            getBoardColors: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<BoardsController>(BoardsController);
    boardColorsController = module.get<BoardColorsController>(
      BoardColorsController,
    );
    boardsService = module.get(BoardsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should expose available board colors', async () => {
    const colors = [{ id: '1', name: 'Blue', hex: '#001aff' }];
    boardsService.getBoardColors.mockResolvedValue(colors as any);

    await expect(boardColorsController.getBoardColors()).resolves.toEqual(
      colors,
    );
  });
});
