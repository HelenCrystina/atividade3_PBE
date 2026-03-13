import { Request, Response } from 'express'
import { ProdutoService } from "../services/produto.service";
import { Produto } from '../models/produtos.model';

export class ProdutoController {
    constructor(private _service = new ProdutoService()) { }

    buscarCategoria = async (req: Request, res: Response) => {
        try {
            const idProduto = Number(req.params.idProduto);
            if (idProduto) {
                const resultadoSelecionaId = await this._service.selecionaId(idProduto)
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
            const { nome, preco, idCategoria, imagem } = req.body;
            //const { filename } = req.file;

            if (
                !idCategoria || !nome || !preco) {
                return res.status(400).json({ message: "Verifique os dados enviados e tente novamente" });
            }


            // if (req.files) {
            //     return res.status(400).json({ message: "O arquivo não foi enviado" });
            // }
            

            const resultado = await Produto.criar(
                idCategoria,
                nome,
                preco,
                imagem
            );


            res.status(201).json({ message: "Registro incluído com sucesso", data: resultado });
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
            const { nome, preco, imagem, idCategoria } = req.body;
            const idProduto = Number(req.params.idProduto);
            const alterado = await this._service.editar(nome, preco, imagem, idCategoria, idProduto);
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