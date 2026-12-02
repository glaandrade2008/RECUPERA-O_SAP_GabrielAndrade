// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO TUTOR
const tutorControllers = require("../controllers/tutorControllers.js")

// ROTAS DOS TUTORES
// CRUD
// MOSTRA A PÁGINA DE CRIAR TUTOR
router.get("/cadastrar", (req,res) => {
    res.render("tutores/cadastrar");
})

// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/cadastrar", tutorControllers.criar)

// MOSTRA A PÁGINA DE EDITAR TUTOR
router.get("/editar/:id", tutorControllers.renderizarEditar)
router.post("/editar/:id", tutorControllers.editar)

// MOSTRA A PÁGINA DE LISTAR TUTORES
router.get("/listar", tutorControllers.listar)

router.get("/", tutorControllers.listar)

// EXPORTAR O ROUTER
module.exports = router
