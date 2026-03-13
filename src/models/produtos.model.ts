import { RowDataPacket } from "mysql2"; // Importa o tipo base para tipagem de retorno do MySQL

export interface IProduto extends RowDataPacket {
    idProduto?: number;
    idCategoria?: number;
    nome?: string;
    preco?: number;
    imagem?: string
}
export class Produto {
    private _idProduto?: number;
    private _idCategoria?: number;
    private _nome: string = '';
    private _preco: number = 0;
    private _imagem?: string;


    constructor(nome: string, preco: number, imagem?: string, idProduto?: number, idCategoria?: number) {
        this._nome = nome;
        this._preco = preco;
        this._imagem = imagem;
        this._idProduto = idProduto;
        this._idCategoria = idCategoria;
    }

    // GETTERS
    public get IdCategoria(): number | undefined {
        return this._idCategoria // Retorna o ID
    }

    public get IdProduto(): number | undefined {
        return this._idProduto
    }
    public get Nome(): string {
        return this._nome
    }

    public get Preco(): number {
        return this._preco
    }
    public get Imagem(): string | undefined{
        return this._imagem
    }

    // SETTERS
    // public set Descricao(value: string) {
    //     this._validarDescricao(value); // Valida antes de alterar
    //     this._descricao = value; // Define a descrição
    // }


    // DESIGN PATTERNS => FACTORY

    public static criar(nome: string, preco: number, imagem: string, idCategoria: number): Produto {
        return new Produto(nome, preco, imagem, idCategoria)
    }
    public static editar(nome: string, preco: number, imagem: string, idCategoria: number, idProduto: number) {
        return new Produto(nome, preco, imagem, idCategoria, idProduto)
    }


    // private _validarDescricao(value: string): void {
    //     console.log(value);
    //     if (!value || value.trim().length < 3) {
    //         throw new Error('Nome da categoria deve ter pelo menos 3 caracteres')
    //     }
    //     if (value.trim().length > 45) {
    //         throw new Error('Nome da categoria deve ter no máximo 45 caracteres')
    //     }
    // }
}

