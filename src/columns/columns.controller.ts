import { ColumnsService } from './columns.service';
import { Controller, Post, Body, Param } from '@nestjs/common';

@Controller('boards/:boardId/columns')
export class ColumnsController {
  constructor(private readonly columnsService: ColumnsService) {}

  @Post()
  async create(
    @Param('boardId') boardId: string,
    @Body() body: { name: string; order: number },
  ) {
    return this.columnsService.create(boardId, body);
  }
}
