import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Board, BoardColor } from '@prisma/client';

@Injectable()
export class BoardsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    name: string;
    colorId?: number | null;
  }): Promise<Board & { boardColor: BoardColor | null }> {
    const { name, colorId } = data;

    if (colorId != null) {
      const boardColor = await this.prisma.boardColor.findUnique({
        where: { id: colorId },
      });

      if (!boardColor) {
        throw new NotFoundException('Board color not found');
      }

      return this.prisma.board.create({
        data: {
          name,
          boardColor: { connect: { id: colorId } },
        },
        include: { boardColor: true },
      }) as Promise<Board & { boardColor: BoardColor | null }>;
    }

    return this.prisma.board.create({
      data: { name },
      include: { boardColor: true },
    }) as Promise<Board & { boardColor: BoardColor | null }>;
  }

  async findAll(): Promise<(Board & { boardColor: BoardColor | null })[]> {
    return this.prisma.board.findMany({
      include: { boardColor: true },
    }) as Promise<(Board & { boardColor: BoardColor | null })[]>;
  }

  async findOne(
    id: string,
  ): Promise<(Board & { boardColor: BoardColor | null }) | null> {
    return this.prisma.board.findUnique({
      where: { id },
      include: {
        columns: {
          orderBy: { order: 'asc' },
          include: { cards: true },
        },
        boardColor: true,
      },
    }) as Promise<(Board & { boardColor: BoardColor | null }) | null>;
  }

  async getBoardColors(): Promise<BoardColor[]> {
    return this.prisma.boardColor.findMany();
  }
}
