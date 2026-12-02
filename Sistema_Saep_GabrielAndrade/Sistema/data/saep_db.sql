-- BANCO DA CLÍNICA VETERINÁRIA

-- CRIAR O BANCO 
CREATE DATABASE saep_db;

-- UTILIZAR O BANCO
USE saep_db;

-- CRIAR AS TABELAS

-- CRIAR TABELA USUÁRIOS
CREATE TABLE tb_usuarios(
	id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    senha VARCHAR(15)
);


-- TABELA TUTORES
CREATE TABLE tb_tutores(
	id_tutor INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(15),
    telefone VARCHAR(15),
    email VARCHAR(100)
);


-- TABELA PETS
CREATE TABLE tb_pets(
	id_pet INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(100),
    idade INT,
    tutor INT,
    -- CHAVE ESTRANGEIRA
    FOREIGN KEY (tutor) REFERENCES tb_tutores(id_tutor)
);


-- TABELA AGENDAMENTO
CREATE TABLE tb_agendamento(
	id_agendamento INT PRIMARY KEY AUTO_INCREMENT,
    dt_agendamento DATE,
    usuario INT,
    tutor INT,
    pet INT,
    -- CHAVES ESTRANGEIRAS
    FOREIGN KEY (usuario) REFERENCES tb_usuarios(id_usuario),
    FOREIGN KEY (tutor) REFERENCES tb_tutores(id_tutor),
    FOREIGN KEY (pet) REFERENCES tb_pets(id_pet)
);


-- INSERIR INFORMAÇÕES
-- usuarios
INSERT INTO 
	tb_usuarios(nome, email, senha)
VALUES 
    ("Jeferson", "jefinhoparafal@gmail.com", "242526"),
    ("Gabriela", "gabiznhal@gmail.com", "272829"),
    ("Mario", "mariogalera@gmail.com", "666777");

-- tutores
INSERT INTO 
	tb_tutores(nome, cpf, telefone, email)
VALUES 
    ("Fabricio", "44422233322", "27999332288", "fab28@gmail.com"),
    ("Guilherme", "55566688877", "28555007788", "gui30@gmail.com"),
    ("Gabriel", "22288877733", "31666445522", "gab66@gmail.com");

-- pets
INSERT INTO 
	tb_pets(nome, especie, idade, tutor)
VALUES
    ("Thor", "Cachorro", 10, 1),
    ("Rosangela", "Gato", 15, 2),
    ("Valeria", "Cabra", 4, 3);

-- agendamentos
INSERT INTO 
	tb_agendamento(dt_agendamento, usuario, tutor, pet)
VALUES
    ("2026-12-10", 1, 1, 1),
    ("2026-12-03", 2, 2, 2),
    ("2026-12-07", 3, 3, 3);


-- BUSCAR INFORMAÇÕES
SELECT * FROM tb_usuarios;
SELECT * FROM tb_tutores;
SELECT * FROM tb_pets;
SELECT * FROM tb_agendamento;

-- JOINS - JUNTAR TABELAS 
SELECT *
	FROM tb_agendamento AS ag
JOIN 
	tb_tutores AS tu
ON 
	ag.tutor = tu.id_tutor -- iguala o campo pelo nome das colunas
JOIN
	tb_pets AS pe
ON
	ag.pet = pe.id_pet; -- aqui também
