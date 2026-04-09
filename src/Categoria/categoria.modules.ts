import { CategoriaController } from './controller/categoria.controller';
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Categoria } from "./entities/categoria.entity";
import { CategoriaService } from "./services/categoria.service";



@Module({
    imports: [TypeOrmModule.forFeature([Categoria])], // Importa o Postagem como uma entidade do TypeOrmModule
    providers: [CategoriaService], //Define a PostagemService como servidor
    controllers: [CategoriaController], // 
    exports: [CategoriaService] // Exporta a TypeOrmModule
})
export class CategoriaModule {}