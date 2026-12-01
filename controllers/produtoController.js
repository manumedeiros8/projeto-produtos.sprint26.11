import {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  excluirProduto
} from "../models/produtoModel.js";

export const getProdutos = async (req, res) => {
  try {
    const produtos = await listarProdutos();
    res.json(produtos);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao listar produtos." });
  }
};

export const getProdutosPorCategoria = async (req, res) => {
  try {
    const produtos = await listarProdutos();

    const categoria = req.params.categoria.toLowerCase();

    const resultado = produtos.filter(
      produto =>
        String(produto.categoria).toLowerCase() === categoria
    );

    res.json(resultado);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao buscar categoria." });
  }
};

export const getProdutoPorId = async (req, res) => {
  try {
    const produto = await buscarProdutoPorId(req.params.id);

    if (!produto) {
      return res.status(404).json({
        erro: "Produto não encontrado."
      });
    }

    res.json(produto);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao buscar produto." });
  }
};

export const postProduto = async (req, res) => {
  try {
    const dados = req.body;

    if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
      return res.status(400).json({
        erro: "Informe os dados do produto."
      });
    }

    const novoProduto = await criarProduto(dados);

    res.status(201).json(novoProduto);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao cadastrar produto." });
  }
};

export const putProduto = async (req, res) => {
  try {
    const produto = await atualizarProduto(
      req.params.id,
      req.body
    );

    if (!produto) {
      return res.status(404).json({
        erro: "Produto não encontrado."
      });
    }

    res.json(produto);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao atualizar produto." });
  }
};

export const deleteProduto = async (req, res) => {
  try {
    const excluido = await excluirProduto(req.params.id);

    if (!excluido) {
      return res.status(404).json({
        erro: "Produto não encontrado."
      });
    }

    res.json({
      mensagem: "Produto excluído com sucesso."
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao excluir produto." });
  }
};