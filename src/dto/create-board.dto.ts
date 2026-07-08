import { IsNotEmpty, IsOptional, IsInt, Min, IsString } from 'class-validator';

export class CreateBoardDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  colorId?: number;
}
