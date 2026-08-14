import { BoardsService } from './boards.service';
import { CreateColumnColorDto } from '../dto/create-column-color.dto';
import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBody } from '@nestjs/swagger';

@ApiTags('Column Colors')
@Controller('column-colors')
export class ColumnColorsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Get()
  @ApiOperation({ summary: 'List available column colors' })
  async getColumnColors() {
    return this.boardsService.getColumnColors();
  }

  @Post()
  @ApiOperation({ summary: 'Create a new column color' })
  @ApiBody({ type: CreateColumnColorDto })
  async createColumnColor(@Body() body: CreateColumnColorDto) {
    return this.boardsService.createColumnColor(body as any);
  }
}
