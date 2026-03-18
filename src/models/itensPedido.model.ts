import { RowDataPacket } from "mysql2"; // Importa o tipo base para tipagem de retorno do MySQL

export interface IItemPedido extends RowDataPacket {
    idItem?: number;
    idProduto?: number;
    valorUnitario?: number;
    quantidade?: number;
}
export class Item {
    private _idItem?: number;
    private _idProduto: number = 0;
    private _valorUnitario: number = 0;
    private _quantidade: number = 0;


    constructor(quantidade: number, idProduto: number, valorUnitario: number, idItem?: number) {
        this._quantidade = quantidade;
        this._idProduto = idProduto;
        this._valorUnitario = valorUnitario;
        this._idItem = idItem;
    }

    // GETTERS

    public get IdItem(): number | undefined {
        return this._idItem
    }
    public get Quantidade(): number {
        return this._quantidade // Retorna o ID
    }

    public get IdProduto(): number{
        return this._idProduto
    }
    public get ValorUnitario(): number {
        return this._valorUnitario
    }

    public set ValorUnitario(value: number) {
        this._validarValor(value); // Valida antes de alterar
        this._valorUnitario = value; // Define a descrição
    }


    // DESIGN PATTERNS => FACTORY

    public static criar(idProduto: number, valorUnitario: number, quantidade: number): Item {
        return new Item(idProduto, valorUnitario, quantidade)
    }
    public static editar(idProduto: number, valorUnitario: number, quantidade: number, idItem: number) {
        return new Item(idProduto, valorUnitario, quantidade, idItem)
    }


    private _validarValor(value: number): void {
        console.log(value);
        if (!value || value < 1) {
            throw new Error('O valor do produto é muito baixo!')
        }
    }
}

