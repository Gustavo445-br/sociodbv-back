import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

const conexaoBancoDados = TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'gustavo',
      password: '12340986',
      database: 'sociodbv',
      entities: [],
      synchronize: true,
    })

@Module({
  imports: [conexaoBancoDados],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
