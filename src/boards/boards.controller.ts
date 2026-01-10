import { Prisma } from '@prisma/client';
import { BoardsService } from './boards.service';
import { Controller, Get, Post, Body, Param } from '@nestjs/common';

@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Post()
  async create(@Body() body: Prisma.BoardCreateInput) {
    return this.boardsService.create(body);
  }

  @Get()
  async findAll() {
    return this.boardsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.boardsService.findOne(id);
  }
}
