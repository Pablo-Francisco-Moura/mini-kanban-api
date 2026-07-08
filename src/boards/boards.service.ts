import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Board, ColumnColor } from '@prisma/client';

@Injectable()
export class BoardsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    name: string;
    colorId?: number | null;
  }): Promise<Board> {
    const { name, colorId } = data;

    if (colorId != null) {
      const columnColor = await this.prisma.columnColor.findUnique({
        where: { id: colorId },
      });

      if (!columnColor) {
        throw new NotFoundException('Column color not found');
      }
    }

    return this.prisma.board.create({
      data: { name },
    }) as Promise<Board>;
  }

  async findAll(): Promise<Board[]> {
    return this.prisma.board.findMany();
  }

  async findOne(id: string): Promise<Board | null> {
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
}
