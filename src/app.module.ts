import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { CardsModule } from './cards/cards.module';
import { BoardsModule } from './boards/boards.module';
import { PrismaModule } from './prisma/prisma.module';
import { AppController } from './app.controller';
import { ColumnsModule } from './columns/columns.module';

@Module({
  imports: [PrismaModule, BoardsModule, ColumnsModule, CardsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
