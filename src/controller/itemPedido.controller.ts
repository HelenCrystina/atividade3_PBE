import { Request, Response } from 'express'
import { ItemService } from "../services/itemPedido.service";

export class ItemController {
    constructor(private _service = new ItemService()) { }

    buscarItem = async (req: Request, res: Response) => {
        try {
            const idItem = Number(req.params.idItem);
            if (idItem) {
                const resultadoSelecionaId = await this._service.selecionaId(idItem)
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
            const { idProduto, valorUnitario, quantidade } = req.body;
            const novoRegistro = await this._service.criar(idProduto, valorUnitario, quantidade);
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
            const { idProduto, valorUnitario, quantidade } = req.body;
            const idItem = Number(req.params.idItem);
            const alterado = await this._service.editar(idProduto, valorUnitario, quantidade, idItem);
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