import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MembersModule } from './members/members.module';
import { MatchModule } from './match/match.module';
import { FeedbackModule } from './feedback/feedback.module';
import { AuthModule } from './auth/auth.module';
import { CacheModule } from './common/cache/cache.module';
import { LoggerModule } from './common/logger/logger.module';
import { loadConfig } from './common/config/config.service';

@Module({
  imports: [
    MongooseModule.forRoot(loadConfig().mongodb.uri),
    CacheModule,
    LoggerModule,
    MembersModule,
    MatchModule,
    FeedbackModule,
    AuthModule,
  ],
})
export class AppModule {}
