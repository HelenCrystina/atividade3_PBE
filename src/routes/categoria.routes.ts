import { Router } from "express";
import { CategoriaController } from "../controller/categoria.controller";


const categoriaController = new CategoriaController();
const categoriaRoutes = Router();

categoriaRoutes.get('/categorias', categoriaController.buscarCategoria)
categoriaRoutes.get('/categorias/:idCategoria', categoriaController.buscarCategoria)
categoriaRoutes.post('/categorias', categoriaController.criar)
categoriaRoutes.patch('/categorias/:idCategoria', categoriaController.editar)
// categoriaRoutes.delete('/alunos/:idAluno', alunoController.excluir)


export default categoriaRoutes;