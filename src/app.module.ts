import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './Produto/entities/produto.entity';
import { Categoria } from './Categoria/entities/categoria.entity';
import { ProdutoModule } from './Produto/produto.modules';
import { CategoriaModule } from './Categoria/categoria.modules';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql', // type do database
      host: 'localhost', // host do database
      port: 3306, // porta do database
      username: 'root', // usuario do database
      password: '159875321', // senha do database
      database: 'db_lojagames', // nome do banco de dados no MySQL
      entities: [Produto, Categoria],
      synchronize: true,
      logging: false,
    }),
    ProdutoModule,
    CategoriaModule    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
