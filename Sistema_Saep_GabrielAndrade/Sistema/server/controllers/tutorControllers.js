// IMPORTAÇÃO DO MODEL
const tutorModels = require("../models/tutorModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // CRUD
    // CREATE
    criar: async (req, res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, cpf, telefone, email } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await tutorModels.criarTutor(nome, cpf, telefone, email)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE TUTORES
            res.redirect("/tutores")
        }
        catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao criar o tutor"} )
        }
    },
    // READ
    listar: async (req,res) => {
        try{
            // executa o model
            const listaTutores = await tutorModels.listarTutores()
            // renderiza a tela de lista, passando o que o model te mandou
            res.render('tutores/listar', { listaTutores })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao listar os tutores"})
        }
    },
    // EDITAR
    renderizarEditar: async (req,res) => {
        try{
        // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
        const idDaUrl = req.params.id

        // CHAMA O MODEL, PARA COLETAR AS INFORMAÇÕES DO TUTOR 
        const tutorEditado = await tutorModels.buscarPorId(idDaUrl)

        // RENDERIZA A PÁGINA DE EDITAR, PASSANDO AS INFORMAÇÕES DO TUTOR
        res.render("tutores/editar", { tutorEditado })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao buscar o tutor"})    
        }
    },
    editar: async (req,res) => {
        try{
        // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
        const idDaUrl = req.params.id

        // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
        const { nome, cpf, telefone, email } = req.body

        // PASSA AS INFORMAÇÕES PRO MODEL
        await tutorModels.atualizarTutor(idDaUrl, nome, cpf, telefone, email)

        // REDIRECIONA PARA A PÁGINA DE LISTA DE TUTORES
        res.redirect("/tutores")    
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao editar o tutor"}) 
        }
    }
}
