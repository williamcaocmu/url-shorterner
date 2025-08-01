import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class PaginationDto {
  @Type(() => Number)
  @Transform(({ value }) => +value)
  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(1000)
  page?: number;

  @Type(() => Number)
  @Transform(({ value }) => +value)
  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(1000)
  limit?: number;
}
