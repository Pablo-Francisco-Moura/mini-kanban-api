import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Card, Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CardsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    columnId: string,
    data: Omit<Prisma.CardCreateInput, 'column'>,
  ): Promise<Card> {
    return this.prisma.card.create({
      data: {
        ...data,
        column: { connect: { id: columnId } },
      },
    });
  }

  async update(id: string, data: Prisma.CardUpdateInput): Promise<Card> {
    return this.prisma.card.update({ where: { id }, data });
  }

  async delete(id: string): Promise<Card> {
    return this.prisma.card.delete({ where: { id } });
  }

  async move(id: string, newColumnId: string): Promise<Card> {
    // Verify if the card exists.
    const card = await this.prisma.card.findUnique({ where: { id } });
    if (!card) throw new NotFoundException('Card not found');
    // Verify if the destination column exists.
    const column = await this.prisma.column.findUnique({
      where: { id: newColumnId },
    });
    if (!column) throw new BadRequestException('Destination column not found');
    // Move the card to the new column.
    return this.prisma.card.update({
      where: { id },
      data: { column: { connect: { id: newColumnId } } },
    });
  }
}
