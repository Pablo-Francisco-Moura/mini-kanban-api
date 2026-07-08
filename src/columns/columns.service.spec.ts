import { PrismaService } from '../prisma/prisma.service';
import { ColumnsService } from './columns.service';
import { Test, TestingModule } from '@nestjs/testing';

describe('ColumnsService', () => {
  let service: ColumnsService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ColumnsService,
        {
          provide: PrismaService,
          useValue: {
            board: {
              findUnique: jest.fn().mockResolvedValue({
                id: 'b1',
                name: 'Board 1',
                createdAt: new Date(),
                updatedAt: new Date(),
              }),
            },
            column: {
              create: jest.fn().mockResolvedValue({
                id: '1',
                name: 'To Do',
                order: 1,
                boardId: 'b1',
                createdAt: new Date(),
                updatedAt: new Date(),
                cards: [],
              }),
            },
          },
        },
      ],
    }).compile();

    service = module.get<ColumnsService>(ColumnsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a column', async () => {
    const data = { name: 'To Do', order: 1 };
    const result = await service.create('b1', data as any);
    expect(result).toHaveProperty('name', 'To Do');
    expect(prisma.board.findUnique).toHaveBeenCalledWith({
      where: { id: 'b1' },
    });
    expect(prisma.column.create).toHaveBeenCalledWith({
      data: {
        ...data,
        board: { connect: { id: 'b1' } },
      },
    });
  });

  it('should throw when creating a column for a missing board', async () => {
    prisma.board.findUnique = jest.fn().mockResolvedValue(null) as any;

    await expect(
      service.create('missing-board', { name: 'To Do', order: 1 } as any),
    ).rejects.toThrow('Board not found');

    expect(prisma.column.create).not.toHaveBeenCalled();
  });
});
