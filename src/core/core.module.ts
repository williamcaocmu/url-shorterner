import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import config from './config';
import { DatabaseModule } from './database/database.module';
import { UidModule } from './services/uid/uid.module';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [config] }),
    DatabaseModule,
    UidModule,
  ],
  exports: [ConfigModule, DatabaseModule, UidModule],
})
export class CoreModule {}
