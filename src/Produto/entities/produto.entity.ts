import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../Categoria/entities/categoria.entity";



@Entity({ name: 'tb_produtos' }) 
export class Produto {
  @PrimaryGeneratedColumn() 
  id!: number;

  @IsNotEmpty() 
  @Column({ length: 100, nullable: false })
  titulo!: string;

  @IsNotEmpty()
  @Column('decimal', { precision: 7, scale: 2 })
  preco!: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.produto,{ onDelete: "CASCADE" })

  categoria!: Categoria;
}