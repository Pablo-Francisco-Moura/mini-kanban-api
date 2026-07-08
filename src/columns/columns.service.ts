import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Column, Prisma } from '@prisma/client';

@Injectable()
export class ColumnsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    boardId: string,
    data: Omit<Prisma.ColumnCreateInput, 'board'> & { order: number },
  ): Promise<Column> {
    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
    });

    if (!board) {
      throw new BadRequestException('Board not found');
    }

    return this.prisma.column.create({
      data: {
        ...data,
        board: { connect: { id: boardId } },
      },
    });
  }
}
