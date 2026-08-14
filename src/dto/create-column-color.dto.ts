import { IsNotEmpty, IsString } from 'class-validator';

export class CreateColumnColorDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  hex: string;
}
