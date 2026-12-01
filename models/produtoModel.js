import { readFile, writeFile, mkdir } from "node:fs/promises";

const PASTA = new URL("../data/", import.meta.url);
const ARQUIVO = new URL("../data/produtos.json", import.meta.url);

export async function listarProdutos() {
  try {
    const conteudo = await readFile(ARQUIVO, "utf8");
    return JSON.parse(conteudo);
  } catch (erro) {
    if (erro.code === "ENOENT") {
      return [];
    }

    throw erro;
  }
}

export async function salvarProdutos(produtos) {
  await mkdir(PASTA, { recursive: true });

  await writeFile(
    ARQUIVO,
    JSON.stringify(produtos, null, 2),
    "utf8"
  );
}

export async function buscarProdutoPorId(id) {
  const produtos = await listarProdutos();

  return produtos.find(
    produto => produto.id === Number(id)
  );
}

export async function criarProduto(dados) {
  const produtos = await listarProdutos();

  const id = produtos.reduce(
    (maior, produto) => Math.max(maior, Number(produto.id) || 0),
    0
  ) + 1;

  const novoProduto = {
    id,
    ...dados
  };

  produtos.push(novoProduto);

  await salvarProdutos(produtos);

  return novoProduto;
}

export async function atualizarProduto(id, dados) {
  const produtos = await listarProdutos();

  const indice = produtos.findIndex(
    produto => produto.id === Number(id)
  );

  if (indice === -1) {
    return null;
  }

  produtos[indice] = {
    ...produtos[indice],
    ...dados,
    id: Number(id)
  };

  await salvarProdutos(produtos);

  return produtos[indice];
}

export async function excluirProduto(id) {
  const produtos = await listarProdutos();

  const filtrados = produtos.filter(
    produto => produto.id !== Number(id)
  );

  if (filtrados.length === produtos.length) {
    return false;
  }

  await salvarProdutos(filtrados);

  return true;
}