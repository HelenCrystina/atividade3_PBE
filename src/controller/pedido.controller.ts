 import { Request, Response } from 'express'
 import { PedidoService } from "../services/pedido.service";
 
 export class PedidoController {
     constructor(private _service = new PedidoService()) { }
 
     buscarPedido = async (req: Request, res: Response) => {
         try {
             const idPedido = Number(req.params.idPedido);
             if (idPedido) {
                 const resultadoSelecionaId = await this._service.selecionaId(idPedido)
                 if (resultadoSelecionaId.length === 0) {
                     return res.status(200).json({ message: 'Não há dados com o id pesquisado' })
                 }
                 return res.status(200).json({ resultadoSelecionaId })
             }
             const resultadoSelecionaTodos = await this._service.selecionaTodos();
 
             res.status(200).json({ resultadoSelecionaTodos })
         } catch (error: unknown) {
             console.error(error);
             if (error instanceof Error) {
                 res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
             }
             res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
         }
     }
     criar = async (req: Request, res: Response) => {
         try {
             const { idCliente, idVendedor, idItem } = req.body;
             const novoRegistro = await this._service.criar(idCliente, idVendedor, idItem);
             res.status(201).json({ novoRegistro })
         } catch (error: unknown) {
             console.error(error);
             if (error instanceof Error) {
                 res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
             }
             res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
         }
     }
     editar = async (req: Request, res: Response) => {
         try {
             const { idCliente, idVendedor, idItem, valorTotal } = req.body;
             const idPedido = Number(req.params.idPedido);
             const alterado = await this._service.editar(idCliente, idVendedor, idItem, valorTotal, idPedido);
             res.status(200).json({ alterado });
         } catch (error: unknown) {
             console.error(error);
             if (error instanceof Error) {
                 res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
             }
             res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
         }
     }
 
     // excluir = async (req: Request, res: Response) => {
     //     try {
     //         const id = Number(req.query.id);
     //         const excluir = await this._service.excluir(id);
     //         if (isNaN(id) || !id || id < 1) {
     //             return res.status(400).json({ message: 'O id digitado é inválido' })
     //         }
     //         res.status(200).json({ excluir });
     //     } catch (error) {
     //         console.error(error);
     //         if (error instanceof Error) {
     //             res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
     //         }
     //         res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
     //     }
     // }
 } 