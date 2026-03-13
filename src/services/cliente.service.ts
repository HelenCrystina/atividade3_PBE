import { ClienteRepository } from "../repository/cliente.repository";
import { Cliente } from "../models/cliente.model";

export class ClienteService {
    constructor(private _repository = new ClienteRepository()) { }

    async selecionaTodos() {
        return await this._repository.findAll();
    }

    async selecionaId(idCliente: number) {
        return await this._repository.selectById(idCliente);
    }
    async criar(nome: string, email: string) {
        const categoria = Cliente.criar(nome, email);
        return await this._repository.create(categoria)
    }

    async editar( nome: string, email: string, idCliente: number) {
        const categoria = Cliente.editar(nome, email, idCliente);
        return await this._repository.update(idCliente, categoria);
    }

    // async excluir(idAluno: number) {
    //     return await this._repository.delete(idAluno);
    // }
}