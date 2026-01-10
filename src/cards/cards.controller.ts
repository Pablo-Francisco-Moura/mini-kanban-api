import {
  Put,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Controller,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CardsService } from './cards.service';

@Controller()
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  // POST /columns/:columnId/cards
  @Post('columns/:columnId/cards')
  async create(
    @Param('columnId') columnId: string,
    @Body() body: { title: string; description?: string },
  ) {
    return this.cardsService.create(columnId, body);
  }

  // PUT /cards/:id
  @Put('cards/:id')
  async update(@Param('id') id: string, @Body() body: Prisma.CardUpdateInput) {
    return this.cardsService.update(id, body);
  }

  // DELETE /cards/:id
  @Delete('cards/:id')
  async delete(@Param('id') id: string) {
    return this.cardsService.delete(id);
  }

  // PATCH /cards/:id/move
  @Patch('cards/:id/move')
  async move(@Param('id') id: string, @Body() body: { newColumnId: string }) {
    return this.cardsService.move(id, body.newColumnId);
  }
}
