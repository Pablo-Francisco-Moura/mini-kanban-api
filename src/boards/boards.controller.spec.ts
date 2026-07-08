import { BoardsService } from './boards.service';
import { BoardsController } from './boards.controller';
import { ColumnColorsController } from './column-colors.controller';
import { Test, TestingModule } from '@nestjs/testing';

describe('BoardsController', () => {
  let controller: BoardsController;
  let columnColorsController: ColumnColorsController;
  let boardsService: jest.Mocked<BoardsService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BoardsController, ColumnColorsController],
      providers: [
        {
          provide: BoardsService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            getColumnColors: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<BoardsController>(BoardsController);
    columnColorsController = module.get<ColumnColorsController>(
      ColumnColorsController,
    );
    boardsService = module.get(BoardsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should expose available column colors', async () => {
    const colors = [{ id: '1', name: 'Blue', hex: '#001aff' }];
    boardsService.getColumnColors.mockResolvedValue(colors as any);

    await expect(columnColorsController.getColumnColors()).resolves.toEqual(
      colors,
    );
  });
});
