import { Module } from '@nestjs/common';
import { UidModule } from 'src/core/services/uid/uid.module';
import { UrlController } from './url.controller';
import { UrlService } from './url.service';

@Module({
  imports: [UidModule],
  controllers: [UrlController],
  providers: [UrlService],
})
export class UrlModule {}
