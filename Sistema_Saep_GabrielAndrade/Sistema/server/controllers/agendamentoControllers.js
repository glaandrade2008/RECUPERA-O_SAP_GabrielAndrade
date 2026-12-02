// IMPORTAÇÃO DOS MODELS
const agendamentoModels = require("../models/agendamentoModels.js")
const tutorModels = require("../models/tutorModels.js")
const petModels = require("../models/petModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // CRUD
    // CREATE
    renderizarCadastrar: async (req, res) => {
        try{
            // BUSCA OS TUTORES E OS PETS PRA MOSTRAR NAS CAIXINHAS DE SELEÇÃO
            const listaTutores = await tutorModels.listarTutores()
            const listaPets = await petModels.listarPets()

            // RENDERIZA A PÁGINA DE CADASTRO, PASSANDO AS LISTAS
            res.render("agendamentos/cadastrar", { listaTutores, listaPets })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao abrir o cadastro de agendamento"})
        }
    },
    criar: async (req, res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { data, tutor, pet } = req.body

            // O USUÁRIO QUE AGENDOU É O QUE ESTÁ LOGADO NA SESSÃO
            const usuario = req.usuario.id_usuario

            // PASSA AS INFORMAÇÕES PRO MODEL
            await agendamentoModels.criarAgendamento(data, usuario, tutor, pet)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE AGENDAMENTOS
            res.redirect("/agendamentos")
        }
        catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao criar o agendamento"} )
        }
    },
    // READ
    listar: async (req,res) => {
        try{
            // executa o model
            const listaAgendamentos = await agendamentoModels.listarAgendamentos()
            // renderiza a tela de lista, passando o que o model te mandou
            res.render('agendamentos/listar', { listaAgendamentos })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao listar os agendamentos"})
        }
    },
    // EDITAR
    renderizarEditar: async (req,res) => {
        try{
        // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
        const idDaUrl = req.params.id

        // CHAMA O MODEL, PARA COLETAR AS INFORMAÇÕES DO AGENDAMENTO 
        const agendamentoEditado = await agendamentoModels.buscarPorId(idDaUrl)

        // RENDERIZA A PÁGINA DE EDITAR, PASSANDO AS INFORMAÇÕES DO AGENDAMENTO
        res.render("agendamentos/editar", { agendamentoEditado })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao buscar o agendamento"})    
        }
    },
    editar: async (req,res) => {
        try{
        // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
        const idDaUrl = req.params.id

        // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
        const { data } = req.body

        // PASSA AS INFORMAÇÕES PRO MODEL
        await agendamentoModels.atualizarAgendamento(idDaUrl, data)

        // REDIRECIONA PARA A PÁGINA DE LISTA DE AGENDAMENTOS
        res.redirect("/agendamentos")    
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao editar o agendamento"}) 
        }
    }
}
