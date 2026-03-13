import { db } from "../database/connnection.database";
import { ICliente } from "../models/cliente.model"
import { ResultSetHeader } from "mysql2";

export class ClienteRepository {
    async findAll(): Promise<ICliente[]> { // Método assíncrono que retorna lista de categorias
        const [rows] = await db.execute<ICliente[]>(
            'SELECT * FROM clientes' // Busca todas as categorias
        );
        return rows; // Retorna as linhas encontradas
    }
    async selectById(idCliente: number): Promise<ICliente[]> {
        const sql = 'SELECT * FROM clientes WHERE idCliente=?;';
        const values = [idCliente];
        const [rows] = await db.execute<ICliente[]>(sql, values);
        return rows
    }
    async create(dados: Omit<ICliente, 'idCliente'>): Promise<ResultSetHeader> {
        const sql = 'INSERT INTO clientes (nome, email) VALUES(?, ?);';
        const values = [dados._nome, dados._email];
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa insert

        return rows; // Retorna resultado da operação
    }
    async update(idCliente: number, dados: Omit<ICliente, 'idCliente'>): Promise<ResultSetHeader> {
        const sql = 'UPDATE clientes SET nome=?, email=? WHERE idCliente=?;';
        const values = [dados._nome, dados._email, idCliente];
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

