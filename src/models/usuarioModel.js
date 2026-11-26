var database = require("../database/config")

// autenticar: consulta o usuário por email e senha. Retorna uma Promise com
// o resultado (array). O controller decide o que fazer com o resultado.
function autenticar(email, senha) {
    var instrucaoSql = `
        SELECT id, nome, email FROM usuario WHERE email = ? AND senha = ?;
    `;
    return database.executar(instrucaoSql, [email, senha]);
}

// cadastrar: insere um novo usuário na tabela. O controller trata conflitos
// de e-mail (ER_DUP_ENTRY) e retorna a resposta HTTP adequada.
function cadastrar(nome, email, senha) {
    var instrucaoSql = `
        INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?);
    `;
    return database.executar(instrucaoSql, [nome, email, senha]);
}

module.exports = {
    autenticar,
    cadastrar
};
