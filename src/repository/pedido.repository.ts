import { db } from "../database/connnection.database";
import { IPedido } from "../models/pedido.model"; // Importa interface da categoria
import { ResultSetHeader } from "mysql2";

export class PedidoRepository {
    async findAll(): Promise<IPedido[]> { // Método assíncrono que retorna lista de categorias
        const [rows] = await db.execute<IPedido[]>(
            'SELECT * FROM pedidos' // Busca todas as categorias
        );
        return rows; // Retorna as linhas encontradas
    }
    async selectById(idPedido: number): Promise<IPedido[]> {
        const sql = 'SELECT * FROM pedidos WHERE idPedido=?;';
        const values = [idPedido];
        const [rows] = await db.execute<IPedido[]>(sql, values);
        return rows
    }
    async create(dados: Omit<IPedido, 'idPedido'>): Promise<ResultSetHeader> {
        const sql = 'INSERT INTO pedidos (idCliente, idVendedor, idItem) VALUES(?, ?, ?);';
        const values = [dados._idCliente, dados._idVendedor, dados._idItem, dados._valorTotal]; // Valores que serão inseridos
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa insert
        return rows; // Retorna resultado da operação
    }
    async update(idPedido: number, dados: Omit<IPedido, 'idPedido'>): Promise<ResultSetHeader> {
        const sql = 'UPDATE itensPedidos SET idCliente=?, idVendedor=?, idItem=?, valorTotal=? WHERE idPedido=?;';
        const values = [dados._idCliente, dados._idVendedor, dados._idItem, dados._valorTotal, idPedido];
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa update
        return rows;
    }
}

