import { ColumnsService } from './columns.service';
import { Controller, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiParam } from '@nestjs/swagger';
import { CreateColumnDto } from '../dto/create-column.dto';

@ApiTags('Columns')
@Controller('boards/:boardId/columns')
export class ColumnsController {
  constructor(private readonly columnsService: ColumnsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a column in a board' })
  @ApiParam({ name: 'boardId', type: Number })
  @ApiBody({ schema: { example: { name: 'Homolog', order: 1, colorId: 1 } } })
  async create(
    @Param('boardId', ParseIntPipe) boardId: number,
    @Body() body: CreateColumnDto,
  ) {
    return this.columnsService.create(boardId, body);
  }
}
