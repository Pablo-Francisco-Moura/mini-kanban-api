import { Module } from '@nestjs/common';
import { ColumnsService } from './columns.service';
import { ColumnsController } from './columns.controller';
import { ColumnsUpdateController } from './columns.update.controller';

@Module({
  controllers: [ColumnsController, ColumnsUpdateController],
  providers: [ColumnsService],
})
export class ColumnsModule {}
