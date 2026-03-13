import { VendedorRepository } from "../repository/vendedor.repository";
import { Vendedor } from "../models/vendedor.model";

export class VendedorService {
    constructor(private _repository = new VendedorRepository()) { }

    async selecionaTodos() {
        return await this._repository.findAll();
    }

    async selecionaId(idVendedor: number) {
        return await this._repository.selectById(idVendedor);
    }
    async criar(nome: string) {
        const categoria = Vendedor.criar(nome);
        return await this._repository.create(categoria)
    }

    async editar( nome: string, idVendedor: number) {
        const categoria = Vendedor.editar(nome, idVendedor);
        return await this._repository.update(idVendedor, categoria);
    }

    // async excluir(idAluno: number) {
    //     return await this._repository.delete(idAluno);
    // }
}