import { RowDataPacket } from "mysql2"; // Importa o tipo base para tipagem de retorno do MySQL

export interface IVendedor extends RowDataPacket {
    idVendedor?: number;
    nome?: string;
}
export class Vendedor {
    private _idVendedor?: number;
    private _nome: string = '';

    constructor(nome: string, idVendedor?: number) {
        this._nome = nome;
        this._idVendedor = idVendedor;
    }

    // GETTERS
    public get IdVendedor(): number | undefined {        
        return this._idVendedor // Retorna o ID
    }

    public get Nome(): string {
        return this._nome
    }

    // SETTERS
    public set Nome(value: string) {
        this._validarDescricao(value); // Valida antes de alterar
        this._nome = value; // Define a descrição
    }


    // DESIGN PATTERNS => FACTORY

    public static criar(nome: string): Vendedor {
        return new Vendedor(nome)
    }
    public static editar(nome: string, idVendedor: number) {
        return new Vendedor(nome, idVendedor)
    }


    private _validarDescricao(value: string): void {
        console.log(value);
        if (!value || value.trim().length < 3) {
            throw new Error('Nome da categoria deve ter pelo menos 3 caracteres')
        }
        if (value.trim().length > 45) {
            throw new Error('Nome da categoria deve ter no máximo 45 caracteres')
        }
    }
}

