import { Produto } from '../models/Produto.js';

export async function listarProdutos(req, res) {
    try {
        const produtos = await Produto.findAll({ order: [['id', 'ASC']] });
        return res.status(200).json(produtos);
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao listar produtos.' });
    }
}

export async function buscarProduto(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ mensagem: 'ID de produto inválido.' });
    }

    try {
        const produto = await Produto.findByPk(id);

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        return res.status(200).json(produto);
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao buscar produto.' });
    }
}

export async function cadastrarProduto(req, res) {
    const produto = {
        nome: req.body.nome,
        codigo: req.body.codigo,
        descricao: req.body.descricao,
        estoque: req.body.estoque,
        estoqueMinimo: req.body.estoqueMinimo
    };

    if (typeof produto.nome !== 'string' || !produto.nome.trim() || produto.nome.trim().length > 255 ||
        typeof produto.codigo !== 'string' || !produto.codigo.trim() || produto.codigo.trim().length > 255) {
        return res.status(400).json({ mensagem: 'Informe nome e código com até 255 caracteres.' });
    }

    if (produto.descricao != null && (typeof produto.descricao !== 'string' || produto.descricao.length > 255)) {
        return res.status(400).json({ mensagem: 'A descrição deve ter até 255 caracteres.' });
    }

    if (!Number.isInteger(produto.estoqueMinimo) || produto.estoqueMinimo < 0) {
        return res.status(400).json({ mensagem: 'Informe um estoque mínimo inteiro maior ou igual a zero.' });
    }

    if (!Number.isInteger(produto.estoque) || produto.estoque < 0) {
        return res.status(400).json({ mensagem: 'Informe um estoque inteiro maior ou igual a zero.' });
    }

    try {
        produto.nome = produto.nome.trim();
        produto.codigo = produto.codigo.trim();
        produto.descricao = produto.descricao ?? null;

        const produtoExistente = await Produto.findOne({
            where: { codigo: produto.codigo }
        });

        if (produtoExistente) {
            return res.status(409).json({ mensagem: 'Código de produto já cadastrado.' });
        }

        const produtoCadastrado = await Produto.create(produto);

        return res.status(201).json(produtoCadastrado);
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao cadastrar produto.' });
    }
}

export async function atualizarProduto(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ mensagem: 'ID inválido.' });
    }

    const produto = {
        nome: req.body.nome,
        codigo: req.body.codigo,
        descricao: req.body.descricao,
        estoqueMinimo: req.body.estoqueMinimo
    };

    if (typeof produto.nome !== 'string' || !produto.nome.trim() || produto.nome.trim().length > 255 ||
        typeof produto.codigo !== 'string' || !produto.codigo.trim() || produto.codigo.trim().length > 255) {
        return res.status(400).json({ mensagem: 'Informe nome e código com até 255 caracteres.' });
    }

    if (produto.descricao != null && (typeof produto.descricao !== 'string' || produto.descricao.length > 255)) {
        return res.status(400).json({ mensagem: 'A descrição deve ter até 255 caracteres.' });
    }

    if (!Number.isInteger(produto.estoqueMinimo) || produto.estoqueMinimo < 0) {
        return res.status(400).json({ mensagem: 'Informe um estoque mínimo inteiro maior ou igual a zero.' });
    }

    if (Object.hasOwn(req.body, 'estoque')) {
        return res.status(400).json({ mensagem: 'Use a entrada de estoque para alterar o saldo.' });
    }

    try {
        const produtoEncontrado = await Produto.findByPk(id);

        if (!produtoEncontrado) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        produto.nome = produto.nome.trim();
        produto.codigo = produto.codigo.trim();
        produto.descricao = produto.descricao ?? null;

        await produtoEncontrado.update(produto);

        return res.status(200).json(produtoEncontrado);
    } catch (erro) {
        if (erro.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ mensagem: 'Código de produto já cadastrado.' });
        }

        return res.status(500).json({ mensagem: 'Erro ao atualizar produto.' });
    }
}

export async function excluirProduto(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ mensagem: 'ID inválido.' });
    }

    try {
        const registrosExcluidos = await Produto.destroy({
            where: {
                id: id
            }
        });

        if (registrosExcluidos === 0) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        return res.status(204).end();
    } catch (erro) {
        if (erro.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({ mensagem: 'Produto com histórico de expedições não pode ser excluído.' });
        }

        return res.status(500).json({ mensagem: 'Erro ao excluir produto.' });
    }
}