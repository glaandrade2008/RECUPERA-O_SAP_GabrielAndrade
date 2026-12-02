// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarPet: async (nome, especie, idade, tutor) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tb_pets (nome, especie, idade, tutor)
                      VALUES (?, ?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, especie, idade, tutor])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
    // READ
    listarPets: async () => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT p.id_pet, p.nome, p.especie, p.idade, t.nome AS tutor_nome
                     FROM tb_pets AS p
                     JOIN tb_tutores AS t
                     ON p.tutor = t.id_tutor`

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    }
}
