import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UrlService } from './url.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';
import { UrlExistsPipe } from './pipes/url-exists/url-exists.pipe';
import { Url } from '@prisma/client';
import { PaginationDto } from '../../core/dtos/pagination.dto';
import { FilterUrlsDto } from './dto/filter-url.dto';
import { AuthGuard } from 'src/auth/auth.guard';

// prefix: /url
@UseGuards(AuthGuard)
@Controller()
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  @Post('url')
  create(@Body() createUrlDto: CreateUrlDto) {
    return this.urlService.create(createUrlDto);
  }

  @Get('url')
  findAll(@Query() filterUrlsDto: FilterUrlsDto) {
    return this.urlService.findAll(filterUrlsDto);
  }

  @Get(':uid')
  findOne(@Param('uid', UrlExistsPipe) url: Url) {
    return url;
  }

  @Patch('url/:uid')
  update(
    @Param('uid', UrlExistsPipe) url: Url,
    @Body() updateUrlDto: UpdateUrlDto,
  ) {
    return this.urlService.update(url.id, updateUrlDto);
  }

  @Delete('url/:uid')
  remove(@Param('uid', UrlExistsPipe) url: Url) {
    return this.urlService.remove(url.id);
  }
}
