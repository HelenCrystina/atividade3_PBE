import { db } from "../database/connnection.database";
import { IItemPedido } from "../models/itensPedido.model"; // Importa interface da categoria
import { ResultSetHeader } from "mysql2";

export class ItemRepository {
    async findAll(): Promise<IItemPedido[]> { // Método assíncrono que retorna lista de categorias
        const [rows] = await db.execute<IItemPedido[]>(
            'SELECT * FROM itensPedidos' // Busca todas as categorias
        );
        return rows; // Retorna as linhas encontradas
    }
    async selectById(idItem: number): Promise<IItemPedido[]> {
        const sql = 'SELECT * FROM itensPedidos WHERE idItem=?;';
        const values = [idItem];
        const [rows] = await db.execute<IItemPedido[]>(sql, values);
        return rows
    }
    async create(dados: Omit<IItemPedido, 'idItem'>): Promise<ResultSetHeader> {
        const sql = 'INSERT INTO itensPedidos (idProduto, valorUnitario, quantidade) VALUES(?, ?, ?);';
        const values = [dados._idProduto, dados._valorUnitario, dados._quantidade]; // Valores que serão inseridos
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa insert
        return rows; // Retorna resultado da operação
    }
    async update(idItem: number, dados: Omit<IItemPedido, 'idItem'>): Promise<ResultSetHeader> {
        const sql = 'UPDATE itensPedidos SET idProduto=?, valorUnitario=?, quantidade=? WHERE idItem=?;';
        const values = [dados._idProduto, dados._valorUnitario, dados._quantidade, idItem];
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

