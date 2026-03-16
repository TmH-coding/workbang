import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { WorkerModule } from './worker/worker.module';
import { JobModule } from './job/job.module';
import { CompanyModule } from './company/company.module';
import { MatchModule } from './match/match.module';
import { CommissionModule } from './commission/commission.module';
import { AgentModule } from './agent/agent.module';
import { MessageModule } from './message/message.module';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    // Environment config
    ConfigModule.forRoot({ isGlobal: true }),

    // Database
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT, 10) || 3306,
      username: process.env.DB_USERNAME || 'workbang',
      password: process.env.DB_PASSWORD || 'workbang123',
      database: process.env.DB_DATABASE || 'workbang',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: process.env.NODE_ENV !== 'production',
      charset: 'utf8mb4',
      logging: process.env.NODE_ENV === 'development',
    }),

    // Business modules
    AuthModule,
    WorkerModule,
    JobModule,
    CompanyModule,
    MatchModule,
    CommissionModule,
    AgentModule,
    MessageModule,
    UploadModule,
  ],
})
export class AppModule {}
