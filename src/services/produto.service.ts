import { ProdutoRepository } from "../repository/produto.repository";
import { Produto } from "../models/produtos.model";

export class ProdutoService {
    constructor(private _repository = new ProdutoRepository()) { }

    async selecionaTodos() {
        return await this._repository.findAll();
    }

    async selecionaId(idProduto: number) {
        return await this._repository.selectById(idProduto);
    }
    async criar(nome: string, preco: number, imagem: string, idCategoria: number) {
        const produto = Produto.criar(nome, preco, imagem, idCategoria);
        return await this._repository.create(produto)
    }

    async editar(nome: string, preco: number, imagem: string, idCategoria: number, idProduto: number) {
        const categoria = Produto.editar(nome, preco, imagem, idCategoria, idProduto);
        return await this._repository.update(idProduto, categoria);
    }

    // async excluir(idAluno: number) {
    //     return await this._repository.delete(idAluno);
    // }
}