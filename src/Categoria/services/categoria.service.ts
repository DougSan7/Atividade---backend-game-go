import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from './../entities/categoria.entity';
import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { DeleteResult, ILike, Repository } from 'typeorm';



@Injectable()
export class CategoriaService{
  
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>
  ){}
  
  async findAll(): Promise<Categoria[]>{
    return await this.categoriaRepository.find();
  }  
  
  async findById(id:number): Promise<Categoria>{
    const categoria = await this.categoriaRepository.findOne({
      where: {id},
      relations: {produto: true}
    }); 
        
    if(!categoria){
      throw new HttpException('A Categoria inserida não existe.', HttpStatus.NOT_FOUND);
    }
    return categoria;
  }
 
  async findByDescricao(descricao: String): Promise<Categoria[]>{
    return await this.categoriaRepository.find({
      where: { descricao: ILike(`%${descricao}%`) },
      relations: {produto: true}
    });
  }
  
  async create(Categoria: Categoria): Promise<Categoria>{
    return await this.categoriaRepository.save(Categoria);
  }  

  async update(Categoria: Categoria): Promise<Categoria>{

    const buscarCategoria: Categoria = await this.findById(Categoria.id);

    if(!buscarCategoria || !Categoria.id){
      throw new HttpException('A Categoria não foi informada!', HttpStatus.NOT_FOUND);
    }
    return await this.categoriaRepository.save(Categoria);
  }

  async delete(id:number): Promise<DeleteResult>{
    
    await this.findById(id); 
    
    return await this.categoriaRepository.delete(id);
  }
}
