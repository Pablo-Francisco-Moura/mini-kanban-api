import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { BoardsService } from './boards.service';

@ApiTags('Column Colors')
@Controller('column-colors')
export class ColumnColorsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Get()
  @ApiOperation({ summary: 'List available column colors' })
  async getColumnColors() {
    return this.boardsService.getColumnColors();
  }
}
