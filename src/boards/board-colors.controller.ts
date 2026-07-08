import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { BoardsService } from './boards.service';

@ApiTags('Board Colors')
@Controller('board-colors')
export class BoardColorsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Get()
  @ApiOperation({ summary: 'List available board colors' })
  async getBoardColors() {
    return this.boardsService.getBoardColors();
  }
}
