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

  it('should create a board and ignore an incoming color id', async () => {
    const result = await service.create({
      name: 'Test Board',
      colorId: 1,
    } as any);

    expect(prisma.columnColor.findUnique).not.toHaveBeenCalled();
    expect(prisma.board.create).toHaveBeenCalledWith({
      data: {
        name: 'Test Board',
      },
    });
    expect(result).toHaveProperty('name', 'Test Board');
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
