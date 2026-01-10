import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Column, Prisma } from '@prisma/client';

@Injectable()
export class ColumnsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    boardId: string,
    data: Omit<Prisma.ColumnCreateInput, 'board'> & { order: number },
  ): Promise<Column> {
    return this.prisma.column.create({
      data: {
        ...data,
        board: { connect: { id: boardId } },
      },
    });
  }
}
