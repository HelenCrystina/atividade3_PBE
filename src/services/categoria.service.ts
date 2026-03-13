import { CategoriaRepository } from "../repository/categoriaRepository";
import { Categoria } from "../models/categoria.model";

export class CategoriaService {
    constructor(private _repository = new CategoriaRepository()) { }

    async selecionaTodos() {
        return await this._repository.findAll();
    }

    async selecionaId(idCategoria: number) {
        return await this._repository.selectById(idCategoria);
    }
    async criar(descricao: string) {
        const categoria = Categoria.criar(descricao);
        return await this._repository.create(categoria)
    }

    async editar( descricao: string, ativo: boolean, idCategoria: number) {
        const categoria = Categoria.editar(descricao, ativo, idCategoria);
        return await this._repository.update(idCategoria, categoria);
    }

    // async excluir(idAluno: number) {
    //     return await this._repository.delete(idAluno);
    // }
}