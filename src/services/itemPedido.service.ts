import { ItemRepository } from "../repository/itensPedido.repository";
import { Item } from "../models/itensPedido.model";

export class ItemService {
    constructor(private _repository = new ItemRepository()) { }

    async selecionaTodos() {
        return await this._repository.findAll();
    }

    async selecionaId(idItem: number) {
        return await this._repository.selectById(idItem);
    }
    async criar(idProduto: number, valorUnitario: number, quantidade: number) {
        const item = Item.criar(idProduto, valorUnitario, quantidade);
        return await this._repository.create(item)
    }

    async editar(idProduto: number, valorUnitario: number, quantidade: number, idItem: number) {
        const item = Item.editar(idProduto, valorUnitario, quantidade, idItem);
        return await this._repository.update(idProduto, item);
    }

    // async excluir(idAluno: number) {
    //     return await this._repository.delete(idAluno);
    // }
}