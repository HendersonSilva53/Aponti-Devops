const express = require("express")

const router = express.Router()

const produtoController = require("../controller/produtoController")

router.get("/produtos", produtoController.listar)
router.post("/produtos", produtoController.cadastrar)

module.exports = router