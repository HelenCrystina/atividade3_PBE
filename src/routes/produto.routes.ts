import { Router } from "express";
import  uploadImage  from "../middleware/uploadImage.middleware";
import { ProdutoController } from "../controller/produto.controller";



const produtoController = new ProdutoController();
const produtoRoutes = Router();

produtoRoutes.get('/produtos', produtoController.buscarCategoria)
produtoRoutes.get('/produtos/:idProduto', produtoController.buscarCategoria)
produtoRoutes.post('/produtos', uploadImage, produtoController.criar)
produtoRoutes.patch('/produtos/:idProduto', produtoController.editar)
// categoriaRoutes.delete('/alunos/:idAluno', alunoController.excluir)


export default produtoRoutes;