import { BoardsService } from './boards.service';
import { PrismaService } from '../prisma/prisma.service';
import { Test, TestingModule } from '@nestjs/testing';

describe('BoardsService', () => {
  let service: BoardsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BoardsService,
        {
          provide: require('../prisma/prisma.service').PrismaService,
          useValue: {
            board: {
              create: jest
                .fn()
                .mockResolvedValue({
                  id: '1',
                  name: 'Test Board',
                  columns: [],
                  createdAt: new Date(),
                  updatedAt: new Date(),
                }),
              findMany: jest.fn().mockResolvedValue([]),
              findUnique: jest.fn().mockResolvedValue(null),
            },
          },
        },
      ],
    }).compile();

    service = module.get<BoardsService>(BoardsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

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

  it('should create a board', async () => {
    const data = { name: 'Test Board', columns: [] };
    const result = await service.create(data as any);
    expect(result).toHaveProperty('name', 'Test Board');
    expect(prisma.board.create).toHaveBeenCalledWith({ data });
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
});
