import { Module } from "@nestjs/common";
import { Produto } from "./entities/produto.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProdutoService } from "./services/produto.service";
import ProdutoController from "./controller/produto.controller";
import { CategoriaModule } from "../Categoria/categoria.modules";


@Module({
    imports: [TypeOrmModule.forFeature([Produto]), CategoriaModule], // Importa o Postagem como uma entidade do TypeOrmModule
    providers: [ProdutoService], //Define a PostagemService como servidor
    controllers: [ProdutoController], // 
    exports: [TypeOrmModule] // Exporta a TypeOrmModule
})
export class ProdutoModule {}