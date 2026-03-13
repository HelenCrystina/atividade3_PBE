import { db } from "../database/connnection.database";
import { ICategoria } from "../models/categoria.model"; // Importa interface da categoria
import { ResultSetHeader } from "mysql2";

export class CategoriaRepository {
    async findAll(): Promise<ICategoria[]> { // Método assíncrono que retorna lista de categorias
        const [rows] = await db.execute<ICategoria[]>(
            'SELECT * FROM categorias' // Busca todas as categorias
        );
        return rows; // Retorna as linhas encontradas
    }
    async selectById(idCategoria: number): Promise<ICategoria[]> {
        const sql = 'SELECT * FROM categorias WHERE idCategoria=?;';
        const values = [idCategoria];
        const [rows] = await db.execute<ICategoria[]>(sql, values);
        return rows
    }
    async create(dados: Omit<ICategoria, 'idCategoria'>): Promise<ResultSetHeader> {
        const sql = 'INSERT INTO categorias (descricao, ativo) VALUES(?, ?);';
        const values = [dados._descricao, dados._ativo]; // Valores que serão inseridos
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa insert
        return rows; // Retorna resultado da operação
    }
    async update(idCategoria: number, dados: Omit<ICategoria, 'idCategoria'>): Promise<ResultSetHeader> {
        const sql = 'UPDATE categorias SET descricao=?, ativo=? WHERE idCategoria=?;';
        const values = [dados._descricao, dados._ativo, idCategoria];
        console.log(idCategoria); 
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

