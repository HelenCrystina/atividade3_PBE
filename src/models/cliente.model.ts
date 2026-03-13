import { RowDataPacket } from "mysql2"; // Importa o tipo base para tipagem de retorno do MySQL

export interface ICliente extends RowDataPacket {
    idCliente?: number;
    nome?: string;
    email?: string;
}
export class Cliente {
    private _idCliente?: number;
    private _nome: string = '';
    private _email: string = '';

    constructor(nome: string, email: string, idCliente?: number) {
        this._nome = nome;
        this._email = email;
        this._idCliente = idCliente;
    }

    // GETTERS
    public get IdCliente(): number | undefined {        
        return this._idCliente // Retorna o ID
    }

    public get Nome(): string {
        return this._nome
    }
    public get Email(): string {
        return this._email
    }

    // SETTERS
    public set Nome(value: string) {
        this._validarDescricao(value); // Valida antes de alterar
        this._nome = value; // Define a descrição
    }


    // DESIGN PATTERNS => FACTORY

    public static criar(nome: string, email: string): Cliente {
        return new Cliente(nome, email)
    }
    public static editar(nome: string, email: string, idCliente: number) {
        return new Cliente(nome, email, idCliente)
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

