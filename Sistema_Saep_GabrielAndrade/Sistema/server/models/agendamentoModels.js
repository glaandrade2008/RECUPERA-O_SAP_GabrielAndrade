// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarAgendamento: async (data, usuario, tutor, pet) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tb_agendamento (dt_agendamento, usuario, tutor, pet)
                      VALUES (?, ?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [data, usuario, tutor, pet])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
    // READ
    listarAgendamentos: async () => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT a.id_agendamento,
                            DATE_FORMAT(a.dt_agendamento, '%d/%m/%Y') AS data,
                            t.nome AS tutor_nome, t.cpf, t.telefone, t.email,
                            p.nome AS pet_nome, p.especie, p.idade
                     FROM tb_agendamento AS a
                     JOIN tb_tutores AS t
                     ON a.tutor = t.id_tutor
                     JOIN tb_pets AS p
                     ON a.pet = p.id_pet
                     ORDER BY a.dt_agendamento`

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarAgendamento: async (id, data) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `UPDATE tb_agendamento
                     SET dt_agendamento = ?
                     WHERE id_agendamento = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [data, id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    // EDITAR
    buscarPorId: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `SELECT a.id_agendamento,
                            DATE_FORMAT(a.dt_agendamento, '%Y-%m-%d') AS data,
                            t.nome AS tutor_nome, p.nome AS pet_nome
                     FROM tb_agendamento AS a
                     JOIN tb_tutores AS t
                     ON a.tutor = t.id_tutor
                     JOIN tb_pets AS p
                     ON a.pet = p.id_pet
                     WHERE a.id_agendamento = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    }
}
