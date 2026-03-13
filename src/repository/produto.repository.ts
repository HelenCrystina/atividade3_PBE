import { db } from "../database/connnection.database";
import { IProduto } from "../models/produtos.model"; // Importa interface da categoria
import { ResultSetHeader } from "mysql2";

export class ProdutoRepository {
    async findAll(): Promise<IProduto[]> { // Método assíncrono que retorna lista de categorias
        const [rows] = await db.execute<IProduto[]>(
            'SELECT * FROM produtos' // Busca todas as categorias
        );
        return rows; // Retorna as linhas encontradas
    }
    async selectById(idProduto: number): Promise<IProduto[]> {
        const sql = 'SELECT * FROM produtos WHERE idProduto=?;';
        const values = [idProduto];
        const [rows] = await db.execute<IProduto[]>(sql, values);
        return rows
    }
    async create(dados: Omit<IProduto, 'idProduto'>): Promise<ResultSetHeader> {
        const sql = 'INSERT INTO categorias (nome, preco, imagem, idCategoria) VALUES(?, ?, ?, ?);';
        const values = [dados._nome, dados._preco, dados._imagem, dados._idCategoria]; // Valores que serão inseridos
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa insert
        return rows; // Retorna resultado da operação
    }
    async update(idProduto: number, dados: Omit<IProduto, 'idProduto'>): Promise<ResultSetHeader> {
        const sql = 'UPDATE categorias SET nome=?, preco=?, imagem=?, idCategoria=? WHERE idProduto=?;';
        const values = [dados._nome, dados._preco, dados._imagem, dados._idCategoria, idProduto];
        console.log(idProduto); 
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa update
        return rows;
    }

    // async delete(idAluno: number): Promise<IAluno[]> {
    //     const sql = 'DELETE FROM alunos WHERE idAluno=?;';
    //     const values = [idAluno]
    //     const [rows] = await db.execute<IAluno[]>(sql, values)
    //     return rows;
    // }
}

