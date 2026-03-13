import { Router } from "express";
import { ClienteController } from "../controller/cliente.controller";


const clienteController = new ClienteController();
const clienteRoutes = Router();

clienteRoutes.get('/clientes', clienteController.buscarCategoria)
clienteRoutes.get('/clientes/:idCliente', clienteController.buscarCategoria)
clienteRoutes.post('/clientes', clienteController.criar)
clienteRoutes.patch('/clientes/:idCliente', clienteController.editar)
// categoriaRoutes.delete('/alunos/:idAluno', alunoController.excluir)


export default clienteRoutes;