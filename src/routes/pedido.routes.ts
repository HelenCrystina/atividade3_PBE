import { Router } from "express";
import { PedidoController } from "../controller/pedido.controller";


const pedidoController = new PedidoController();
const pedidoRoutes = Router();

pedidoRoutes.get('/pedidos', pedidoController.buscarPedido)
pedidoRoutes.get('/pedidos/:idPedido', pedidoController.buscarPedido)
pedidoRoutes.post('/pedidos', pedidoController.criar)
pedidoRoutes.patch('/pedidos/:idPedido', pedidoController.editar)
// categoriaRoutes.delete('/alunos/:idAluno', alunoController.excluir)


export default pedidoRoutes;