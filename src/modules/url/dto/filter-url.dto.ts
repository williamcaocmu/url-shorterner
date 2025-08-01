import { IsOptional } from 'class-validator';
import { PaginationDto } from './../../../core/dtos/pagination.dto';

export class FilterUrlsDto extends PaginationDto {
  @IsOptional()
  filter?: string;
}
