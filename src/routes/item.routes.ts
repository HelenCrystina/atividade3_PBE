import { Router } from "express";
import { ItemController } from "../controller/itemPedido.controller";


const itemController = new ItemController();
const itemRoutes = Router();

itemRoutes.get('/item', itemController.buscarItem)
itemRoutes.get('/item/:idItem', itemController.buscarItem)
itemRoutes.post('/item', itemController.criar)
itemRoutes.patch('/item/:idItem', itemController.editar)
// categoriaRoutes.delete('/alunos/:idAluno', alunoController.excluir)


export default itemRoutes;