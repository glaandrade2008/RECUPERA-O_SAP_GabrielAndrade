// IMPORTAÇÃO DOS MODELS
const petModels = require("../models/petModels.js")
const tutorModels = require("../models/tutorModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // CRUD
    // CREATE
    renderizarCadastrar: async (req, res) => {
        try{
            // BUSCA OS TUTORES PRA MOSTRAR NA CAIXINHA DE SELEÇÃO
            const listaTutores = await tutorModels.listarTutores()

            // RENDERIZA A PÁGINA DE CADASTRO, PASSANDO A LISTA DE TUTORES
            res.render("pets/cadastrar", { listaTutores })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao abrir o cadastro de pet"})
        }
    },
    criar: async (req, res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, especie, idade, tutor } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await petModels.criarPet(nome, especie, idade, tutor)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE PETS
            res.redirect("/pets")
        }
        catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao criar o pet"} )
        }
    },
    // READ
    listar: async (req,res) => {
        try{
            // executa o model
            const listaPets = await petModels.listarPets()
            // renderiza a tela de lista, passando o que o model te mandou
            res.render('pets/listar', { listaPets })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao listar os pets"})
        }
    }
}
