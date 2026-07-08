import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, Min } from 'class-validator';

export class MoveCardDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  newColumnId: number;
}
