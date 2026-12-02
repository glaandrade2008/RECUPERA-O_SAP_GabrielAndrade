// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarTutor: async (nome, cpf, telefone, email) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tb_tutores (nome, cpf, telefone, email)
                      VALUES (?, ?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, cpf, telefone, email])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
    // READ
    listarTutores: async () => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_tutores `

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarTutor: async (id, nome, cpf, telefone, email) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `UPDATE tb_tutores
                     SET nome = ?, cpf = ?, telefone = ?, email = ?
                     WHERE id_tutor = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, cpf, telefone, email, id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    // EDITAR
    buscarPorId: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `SELECT * FROM tb_tutores WHERE id_tutor = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    }
}
