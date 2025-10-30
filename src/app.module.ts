import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { SnakeNamingStrategy } from './utils/snake-naming.strategy';
import { UserModule } from './user/user.module';
import { TodoModule } from './todo/todo.module';


@Module({
  imports: [  
  TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'tejeshp',
    password: 'Test1234',
    database: 'todo',
    namingStrategy: new SnakeNamingStrategy(),
    autoLoadEntities: true,
    synchronize: true,
    // logging: true,
    entities: [join(__dirname, '**/*.entity{.ts,.js}')],
  }), 
  UserModule,
  TodoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
