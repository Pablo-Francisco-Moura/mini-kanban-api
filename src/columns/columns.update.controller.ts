import { ColumnsService } from './columns.service';
import { UpdateColumnDto } from '../dto/update-column.dto';
import { ApiOperation, ApiTags, ApiBody, ApiParam } from '@nestjs/swagger';
import { Controller, Put, Body, Param, ParseIntPipe } from '@nestjs/common';

@ApiTags('Columns')
@Controller('columns')
export class ColumnsUpdateController {
  constructor(private readonly columnsService: ColumnsService) {}

  @Put(':id')
  @ApiOperation({ summary: 'Update a column (name and color)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateColumnDto })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateColumnDto,
  ) {
    return this.columnsService.update(id, body as any);
  }
}
