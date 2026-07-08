import { Module } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { BoardsController } from './boards.controller';
import { BoardColorsController } from './board-colors.controller';

@Module({
  controllers: [BoardsController, BoardColorsController],
  providers: [BoardsService],
})
export class BoardsModule {}
