import { CardsService } from './cards.service';
import { PrismaService } from '../prisma/prisma.service';
import { Test, TestingModule } from '@nestjs/testing';

describe('CardsService', () => {
  let service: CardsService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CardsService,
        {
          provide: PrismaService,
          useValue: {
            card: {
              create: jest.fn().mockResolvedValue({
                id: '1',
                title: 'Task',
                columnId: 'c1',
                createdAt: new Date(),
                updatedAt: new Date(),
              }),
              update: jest.fn().mockResolvedValue({
                id: '1',
                title: 'Task Updated',
                columnId: 'c1',
                createdAt: new Date(),
                updatedAt: new Date(),
              }),
              delete: jest.fn().mockResolvedValue({
                id: '1',
                title: 'Task',
                columnId: 'c1',
                createdAt: new Date(),
                updatedAt: new Date(),
              }),
              findUnique: jest.fn().mockResolvedValue({
                id: '1',
                title: 'Task',
                columnId: 'c1',
                createdAt: new Date(),
                updatedAt: new Date(),
              }),
            },
            column: {
              findUnique: jest.fn().mockResolvedValue({
                id: 'c2',
                name: 'Done',
                order: 2,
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

    service = module.get<CardsService>(CardsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a card', async () => {
    const data = { title: 'Task' };
    const result = await service.create('c1', data as any);
    expect(result).toHaveProperty('title', 'Task');
    expect(prisma.column.findUnique).toHaveBeenCalledWith({
      where: { id: 'c1' },
    });
    expect(prisma.card.create).toHaveBeenCalledWith({
      data: {
        ...data,
        column: { connect: { id: 'c1' } },
      },
    });
  });

  it('should throw when creating a card for a missing column', async () => {
    prisma.column.findUnique = jest.fn().mockResolvedValue(null) as any;

    await expect(
      service.create('missing', { title: 'Task' } as any),
    ).rejects.toThrow('Column not found');

    expect(prisma.card.create).not.toHaveBeenCalled();
  });

  it('should update a card', async () => {
    const data = { title: 'Task Updated' };
    const result = await service.update('1', data as any);
    expect(result).toHaveProperty('title', 'Task Updated');
    expect(prisma.card.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data,
    });
  });

  it('should throw when updating a missing card', async () => {
    prisma.card.findUnique = jest.fn().mockResolvedValue(null) as any;

    await expect(
      service.update('missing', { title: 'x' } as any),
    ).rejects.toThrow('Card not found');

    expect(prisma.card.update).not.toHaveBeenCalled();
  });

  it('should delete a card', async () => {
    const result = await service.delete('1');
    expect(result).toHaveProperty('id', '1');
    expect(prisma.card.delete).toHaveBeenCalledWith({ where: { id: '1' } });
  });

  it('should throw when deleting a missing card', async () => {
    prisma.card.findUnique = jest.fn().mockResolvedValue(null) as any;

    await expect(service.delete('missing')).rejects.toThrow('Card not found');

    expect(prisma.card.delete).not.toHaveBeenCalled();
  });

  it('should move a card', async () => {
    const result = await service.move('1', 'c2');
    expect(result).toHaveProperty('id', '1');
    expect(prisma.card.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(prisma.column.findUnique).toHaveBeenCalledWith({
      where: { id: 'c2' },
    });
    expect(prisma.card.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { column: { connect: { id: 'c2' } } },
    });
  });
});
