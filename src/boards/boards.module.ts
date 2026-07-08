import { Module } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { BoardsController } from './boards.controller';
import { ColumnColorsController } from './column-colors.controller';

@Module({
  controllers: [BoardsController, ColumnColorsController],
  providers: [BoardsService],
})
export class BoardsModule {}
