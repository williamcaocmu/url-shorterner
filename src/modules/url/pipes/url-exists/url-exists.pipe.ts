import { Injectable, NotFoundException, PipeTransform } from '@nestjs/common';
import { UrlService } from '../../url.service';

@Injectable()
export class UrlExistsPipe implements PipeTransform {
  constructor(private readonly urlService: UrlService) {}

  async transform(uid: string) {
    const url = await this.urlService.findOne(uid);

    if (!url) {
      throw new NotFoundException(`URL: ${uid} does not exist`);
    }

    return url;
  }
}
