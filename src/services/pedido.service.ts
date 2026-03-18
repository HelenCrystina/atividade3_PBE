import { PedidoRepository } from "../repository/pedido.repository";
import { Pedido } from "../models/pedido.model";

export class PedidoService {
    constructor(private _repository = new PedidoRepository()) { }

    async selecionaTodos() {
        return await this._repository.findAll();
    }

    async selecionaId(idPedido: number) {
        return await this._repository.selectById(idPedido);
    }
    async criar(idCliente: number, idVendedor: number, idItem: number) {
        const pedido = Pedido.criar(idCliente, idVendedor, idItem);
        return await this._repository.create(pedido)
    }

    async editar( idCliente: number, idVendedor: number, idItem: number, valorTotal: number, idPedido: number) {
        const pedido = Pedido.editar(idCliente, idVendedor, idItem, valorTotal, idPedido);
        return await this._repository.update(idPedido, pedido);
    }
}