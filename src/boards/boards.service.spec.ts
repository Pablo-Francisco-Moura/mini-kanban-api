import { BoardsService } from './boards.service';
import { PrismaService } from '../prisma/prisma.service';
import { Test, TestingModule } from '@nestjs/testing';

describe('BoardsService', () => {
  let service: BoardsService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BoardsService,
        {
          provide: PrismaService,
          useValue: {
            board: {
              create: jest.fn().mockResolvedValue({
                id: '1',
                name: 'Test Board',
                columns: [],
                createdAt: new Date(),
                updatedAt: new Date(),
              }),
              findMany: jest.fn().mockResolvedValue([]),
              findUnique: jest.fn().mockResolvedValue(null),
            },
            columnColor: {
              findUnique: jest.fn().mockResolvedValue(null),
              findMany: jest.fn().mockResolvedValue([]),
            },
          },
        },
      ],
    }).compile();

    service = module.get<BoardsService>(BoardsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a board with a valid color id', async () => {
    const color = { id: 1, name: 'Blue', hex: '#001aff' };
    prisma.columnColor.findUnique = jest.fn().mockResolvedValue(color) as any;

    const result = await service.create({
      name: 'Test Board',
      colorId: 1,
    } as any);

    expect(prisma.columnColor.findUnique).toHaveBeenCalledWith({
      where: { id: 1 },
    });
    expect(prisma.board.create).toHaveBeenCalledWith({
      data: {
        name: 'Test Board',
      },
    });
    expect(result).toHaveProperty('name', 'Test Board');
  });

  it('should throw when the color id does not exist', async () => {
    prisma.columnColor.findUnique = jest.fn().mockResolvedValue(null) as any;

    await expect(
      service.create({
        name: 'Test Board',
        colorId: 999,
      } as any),
    ).rejects.toThrow('Column color not found');

    expect(prisma.board.create).not.toHaveBeenCalled();
  });

  it('should return all boards', async () => {
    const result = await service.findAll();
    expect(Array.isArray(result)).toBe(true);
    expect(prisma.board.findMany).toHaveBeenCalled();
  });

  it('should return null if board not found', async () => {
    const result = await service.findOne('not-exist');
    expect(result).toBeNull();
    expect(prisma.board.findUnique).toHaveBeenCalledWith({
      where: { id: 'not-exist' },
      include: {
        columns: {
          orderBy: { order: 'asc' },
          include: { cards: true },
        },
      },
    });
  });

  it('should list available column colors', async () => {
    prisma.columnColor.findMany = jest
      .fn()
      .mockResolvedValue([{ id: 1, name: 'Blue', hex: '#001aff' }]) as any;

    const result = await service.getColumnColors();

    expect(result).toHaveLength(1);
    expect(prisma.columnColor.findMany).toHaveBeenCalled();
  });
});
