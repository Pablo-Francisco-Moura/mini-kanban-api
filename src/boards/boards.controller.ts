import { BoardsService } from './boards.service';
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiParam } from '@nestjs/swagger';
import { CreateBoardDto } from '../dto/create-board.dto';

@ApiTags('Boards')
@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new board' })
  @ApiBody({
    schema: {
      example: { name: 'Sprint 1' },
    },
  })
  async create(@Body() body: CreateBoardDto) {
    return this.boardsService.create(body);
  }

  @Get()
  @ApiOperation({ summary: 'List all boards' })
  async findAll() {
    return this.boardsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get details of a board (with columns and cards)' })
  @ApiParam({ name: 'id', type: Number })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.boardsService.findOne(id);
  }
}
