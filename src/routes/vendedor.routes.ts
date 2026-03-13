import { Router } from "express";
import { VendedorController } from "../controller/vendedores.controller";


const vendedorController = new VendedorController();
const VendedorRoutes = Router();

VendedorRoutes.get('/vendedor', vendedorController.buscarCategoria)
VendedorRoutes.get('/vendedor/:idVendedor', vendedorController.buscarCategoria)
VendedorRoutes.post('/vendedor', vendedorController.criar)
VendedorRoutes.patch('/vendedor/:idVendedor', vendedorController.editar)
// categoriaRoutes.delete('/alunos/:idAluno', alunoController.excluir)


export default VendedorRoutes;