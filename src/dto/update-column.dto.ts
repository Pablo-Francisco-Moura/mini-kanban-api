import { IsOptional, IsString, IsInt } from 'class-validator';

export class UpdateColumnDto {
  @IsOptional()
  @IsString()
  name?: string;

  // colorId may be a number or null to clear the color. Validation is optional.
  @IsOptional()
  colorId?: number | null;
}
