import { db } from "../database/connnection.database";
import { IVendedor } from "../models/vendedor.model"
import { ResultSetHeader } from "mysql2";

export class VendedorRepository {
    async findAll(): Promise<IVendedor[]> { // Método assíncrono que retorna lista de categorias
        const [rows] = await db.execute<IVendedor[]>(
            'SELECT * FROM vendedores' // Busca todas as categorias
        );
        return rows; // Retorna as linhas encontradas
    }
    async selectById(idVendedor: number): Promise<IVendedor[]> {
        const sql = 'SELECT * FROM clientes WHERE idVendedor=?;';
        const values = [idVendedor];
        const [rows] = await db.execute<IVendedor[]>(sql, values);
        return rows
    }
    async create(dados: Omit<IVendedor, 'idVendedor'>): Promise<ResultSetHeader> {
        const sql = 'INSERT INTO vendedores (nome) VALUES(?);';
        const values = [dados._nome];
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa insert
        return rows; // Retorna resultado da operação
    }
    async update(idVendedor: number, dados: Omit<IVendedor, 'idVendedor'>): Promise<ResultSetHeader> {
        const sql = 'UPDATE vendedores SET nome=? WHERE idVendedor=?;';
        const values = [dados._nome, idVendedor];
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

