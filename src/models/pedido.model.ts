import { RowDataPacket } from "mysql2"; // Importa o tipo base para tipagem de retorno do MySQL

export interface IPedido extends RowDataPacket {
    idPedido?: number;
    idCliente?: number;
    idVendedor?: number;
    idItem?: number;
    valorTotal?: number;
}
export class Pedido {
    private _idPedido?: number;
    private _idCliente: number = 0;
    private _idVendedor: number = 0;
    private _idItem: number = 0;
    private _valorTotal?: number;


    constructor(idCliente: number, idVendedor: number, idItem: number, idPedido?: number, valorTotal?: number) {
        this._idCliente = idCliente;
        this._idVendedor = idVendedor;
        this._idItem = idItem;
        this._idPedido = idPedido;
        this._valorTotal = valorTotal;
    }

    // GETTERS
    public get IdPedido(): number | undefined {
        return this._idPedido // Retorna o ID
    }

    public get ValorTotal(): number | undefined {
        return this._valorTotal
    }
    public get IdVendedor(): number {
        return this._idVendedor
    }

    public get IdCliente(): number {
        return this._idCliente
    }
    public get IdItem(): number {
        return this._idItem
    }


    // DESIGN PATTERNS => FACTORY

    public static criar(idCliente: number, idVendedor: number, idItem: number): Pedido {
        return new Pedido(idCliente, idVendedor, idItem)
    }
    public static editar(idCliente: number, idVendedor: number, idItem: number, valorTotal: number, idPedido: number) {
        return new Pedido(idCliente, idVendedor, idItem, valorTotal, idPedido)
    }

}

