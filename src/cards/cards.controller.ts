import {
  Put,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Controller,
  ParseIntPipe,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CardsService } from './cards.service';
import { ApiTags, ApiOperation, ApiBody, ApiParam } from '@nestjs/swagger';
import { CreateCardDto } from '../dto/create-card.dto';
import { MoveCardDto } from '../dto/move-card.dto';

@ApiTags('Cards')
@Controller()
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  // POST /columns/:columnId/cards
  @Post('columns/:columnId/cards')
  @ApiOperation({ summary: 'Create a card in a column' })
  @ApiParam({ name: 'columnId', type: Number })
  @ApiBody({
    schema: {
      example: { title: 'New Card', description: 'Optional description' },
    },
  })
  async create(
    @Param('columnId', ParseIntPipe) columnId: number,
    @Body() body: CreateCardDto,
  ) {
    return this.cardsService.create(columnId, body);
  }

  // PUT /cards/:id
  @Put('cards/:id')
  @ApiOperation({ summary: 'Update a card' })
  @ApiParam({ name: 'id', type: String })
  @ApiBody({
    schema: {
      example: { title: 'New title', description: 'New description' },
    },
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Prisma.CardUpdateInput,
  ) {
    return this.cardsService.update(id, body);
  }

  // DELETE /cards/:id
  @Delete('cards/:id')
  @ApiOperation({ summary: 'Remove a card' })
  @ApiParam({ name: 'id', type: String })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.cardsService.delete(id);
  }

  // PATCH /cards/:id/move
  @Patch('cards/:id/move')
  @ApiOperation({ summary: 'Move a card to another column' })
  @ApiParam({ name: 'id', type: String })
  @ApiBody({ schema: { example: { newColumnId: 'uuid-of-new-column' } } })
  async move(@Param('id', ParseIntPipe) id: number, @Body() body: MoveCardDto) {
    return this.cardsService.move(id, body.newColumnId);
  }
}
