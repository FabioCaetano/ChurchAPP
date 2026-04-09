import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { PrismaService } from './prisma/prisma.service';
import { AuthModule } from './modules/auth/auth.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { PeopleModule } from './modules/people/people.module';
import { GroupsModule } from './modules/groups/groups.module';
import { ServicePlansModule } from './modules/services/service-plans.module';

@Module({
  imports: [
    // Global config
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Event emitter (para eventos internos)
    EventEmitterModule.forRoot(),

    // BullMQ (filas simples com Redis) - opcional para dev
    // BullModule.forRoot({
    //   connection: {
    //     host: process.env.REDIS_HOST || 'localhost',
    //     port: parseInt(process.env.REDIS_PORT || '6379'),
    //   },
    // }),

    // Módulos
    AuthModule,
    TenantsModule,
    PeopleModule,
    GroupsModule,
    ServicePlansModule,
  ],
})
export class AppModule {}
