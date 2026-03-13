import { RowDataPacket } from "mysql2"; // Importa o tipo base para tipagem de retorno do MySQL

export interface ICategoria extends RowDataPacket {
    idCategoria?: number;
    descricao?: string;
    ativo?: boolean;
}
/// Não colocamos o ? quando não precisamos delas na criação do objeto
export class Categoria {
    private _idCategoria?: number;
    private _descricao: string = ''; 
    private _ativo: boolean;

    // Contructor => O ID e o ativo pode ser considerado opcional
    constructor(descricao: string, ativo?: boolean, idCategoria?: number) {
        this._descricao = descricao; 
        this._ativo = ativo ?? true;
        this._idCategoria = idCategoria;
    }

    // GETTERS
    public get IdCategoria(): number | undefined {
        return this._idCategoria // Retorna o ID
    }

    public get Descricao(): string {
        return this._descricao
    }
    public get Ativo(): boolean {
        return this._ativo
    }

    // SETTERS
    public set Descricao(value: string) {
        this._validarDescricao(value); // Valida antes de alterar
        this._descricao = value; // Define a descrição
    }


    // DESIGN PATTERNS => FACTORY

    public static criar(descricao: string): Categoria {
        return new Categoria(descricao)
    }
    public static editar(descricao: string, ativo: boolean, idCategoria: number ) {
        return new Categoria(descricao, ativo, idCategoria)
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

