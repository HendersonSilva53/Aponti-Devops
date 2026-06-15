const ProdutoModel = require("../model/produtoModel")

async function listar(req, res) {
    try{
        const produtos = await ProdutoModel.listar()
        res.json(produtos)
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: error.message})
    }
}

async function cadastrar(req, res) {
    try {
        const { nome, preco } = req.body
        const produto = await ProdutoModel.cadastrar(nome, preco)
        
        res.status(201).json({ messagem: "Produto cadastrado!" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: error.message})
    }
}

module.exports = {
    listar,
    cadastrar
}   