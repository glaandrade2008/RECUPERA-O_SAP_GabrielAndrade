// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO AGENDAMENTO
const agendamentoControllers = require("../controllers/agendamentoControllers.js")

// ROTAS DOS AGENDAMENTOS
// CRUD
// MOSTRA A PÁGINA DE CRIAR AGENDAMENTO
router.get("/cadastrar", agendamentoControllers.renderizarCadastrar)

// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/cadastrar", agendamentoControllers.criar)

// MOSTRA A PÁGINA DE EDITAR AGENDAMENTO
router.get("/editar/:id", agendamentoControllers.renderizarEditar)
router.post("/editar/:id", agendamentoControllers.editar)

// MOSTRA A PÁGINA DE LISTAR AGENDAMENTOS
router.get("/listar", agendamentoControllers.listar)

router.get("/", agendamentoControllers.listar)

// EXPORTAR O ROUTER
module.exports = router
