import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Board, ColumnColor } from '@prisma/client';

@Injectable()
export class BoardsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { name: string }): Promise<Board> {
    const { name } = data;

    return this.prisma.board.create({
      data: { name },
    }) as Promise<Board>;
  }

  async findAll(): Promise<Board[]> {
    return this.prisma.board.findMany();
  }

  async findOne(id: number): Promise<Board | null> {
    return this.prisma.board.findUnique({
      where: { id },
      include: {
        columns: {
          orderBy: { order: 'asc' },
          include: { cards: true },
        },
      },
    }) as Promise<Board | null>;
  }

  async getColumnColors(): Promise<ColumnColor[]> {
    return this.prisma.columnColor.findMany();
  }

  async createColumnColor(data: { name: string; hex: string }): Promise<ColumnColor> {
    const { name, hex } = data;
    return this.prisma.columnColor.create({ data: { name, hex } });
  }
}
