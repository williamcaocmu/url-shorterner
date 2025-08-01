import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DatabaseService } from 'src/core/database/database.service';
import { UidService } from 'src/core/services/uid/uid.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';
import { FilterUrlsDto } from './dto/filter-url.dto';

@Injectable()
export class UrlService {
  private host: string;

  constructor(
    private readonly uidService: UidService,
    private readonly db: DatabaseService,
    private readonly configService: ConfigService,
  ) {}

  onModuleInit() {
    this.host = this.configService.getOrThrow(`host`);
  }

  private generateUrl() {
    const uid = this.uidService.generate();
    return `${this.host}/${uid}`;
  }

  create(createUrlDto: CreateUrlDto) {
    const url = this.generateUrl();
    return this.db.url.create({
      data: { ...createUrlDto, url },
    });
  }

  async findAll(filterUrlsDto: FilterUrlsDto) {
    const { page = 1, limit = 10, filter } = filterUrlsDto;

    const whereClause = filter
      ? {
          OR: [
            { title: { contains: filter } },
            { description: { contains: filter } },
            { redirect: { contains: filter } },
            { url: { contains: filter } },
          ],
        }
      : {};

    const skip = (page - 1) * limit;
    const data = await this.db.url.findMany({
      skip,
      take: +limit,
      where: whereClause,
    });
    const totalCount = await this.db.url.count({
      where: whereClause,
    });

    const meta = {
      totalCount,
      currentPage: page,
      perPage: limit,
      totalPages: Math.ceil(totalCount / limit),
      hasNextPage: skip + limit < totalCount,
      hasPreviousPage: skip > 0 && page > 1,
    };

    return { data, meta };
  }

  findOne(uid: string) {
    const url = `${this.host}/${uid}`;
    return this.db.url.findUnique({ where: { url } });
  }

  update(id: number, updateUrlDto: UpdateUrlDto) {
    return this.db.url.update({
      where: { id },
      data: updateUrlDto,
    });
  }

  remove(id: number) {
    return this.db.url.delete({ where: { id } });
  }
}
