import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Column, Prisma } from '@prisma/client';

@Injectable()
export class ColumnsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    boardId: number,
    data: Omit<Prisma.ColumnCreateInput, 'board' | 'columnColor'> & {
      order: number;
      colorId?: number;
    },
  ): Promise<Column> {
    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
    });

    if (!board) {
      throw new BadRequestException('Board not found');
    }

    const { colorId, ...columnData } = data;

    if (colorId != null) {
      const columnColor = await this.prisma.columnColor.findUnique({
        where: { id: colorId },
      });

      if (!columnColor) {
        throw new NotFoundException('Column color not found');
      }

      return this.prisma.column.create({
        data: {
          ...columnData,
          board: { connect: { id: boardId } },
          columnColor: { connect: { id: colorId } },
        },
      });
    }

    return this.prisma.column.create({
      data: {
        ...columnData,
        board: { connect: { id: boardId } },
      },
    });
  }
}
