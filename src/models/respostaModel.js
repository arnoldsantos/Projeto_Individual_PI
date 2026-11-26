var database = require("../database/config");

// Modelo de dados para respostas: contém funções que executam queries SQL
// e retornam Promises (a camada de controller chama essas funções).

// cadastrar: insere uma nova resposta na tabela.
function cadastrar(resposta) {
    var instrucaoSql = `
        INSERT INTO resposta (
            fk_usuario, area, area_outra, artista, impacto, horas, depoimento
        ) VALUES (?, ?, ?, ?, ?, ?, ?);
    `;
    var params = [
        resposta.fk_usuario,
        resposta.area,
        resposta.area_outra,
        resposta.artista,
        resposta.impacto,
        resposta.horas,
        resposta.depoimento
    ];
    return database.executar(instrucaoSql, params);
}

// listar: devolve as respostas (usado se precisarmos listar tudo no futuro).
function listar() {
    var instrucao = `
        SELECT
            idResposta, fk_usuario, area, artista,
            impacto AS impacto,
            horas,
            depoimento,
            dtResposta
        FROM resposta
        ORDER BY dtResposta DESC;
    `;
    return database.executar(instrucao);
}

// obterAgregadosArtistas: retorna os artistas com contagem de respostas,
// média de impacto e horas médias (limitável).
function obterAgregadosArtistas(limit) {
    var instrucao = `
        SELECT artista, COUNT(*) AS respostas,
               ROUND(AVG(impacto) / 5 * 100, 1) AS avg_score,
               ROUND(AVG(horas), 1) AS horas_medias
        FROM resposta
        GROUP BY artista
        ORDER BY respostas DESC, artista ASC
        LIMIT ?;
    `;
    return database.executar(instrucao, [Number(limit) || 5]);
}

// obterAgregadosAreas: conta quantas respostas cada área recebeu.
function obterAgregadosAreas() {
    var instrucao = `
        SELECT area, COUNT(*) AS respostas
        FROM resposta
        GROUP BY area
        ORDER BY respostas DESC, area ASC;
    `;
    return database.executar(instrucao);
}

// obterKpis: total de respostas, média de impacto (0..100) e média de horas.
function obterKpis() {
    var instrucao = `
        SELECT
            COUNT(*) AS total_respostas,
            ROUND(AVG(impacto) / 5 * 100, 1) AS avg_impacto,
            ROUND(AVG(horas), 1) AS avg_horas
        FROM resposta;
    `;
    return database.executar(instrucao);
}

// obterDepoimentos: retorna depoimentos não vazios, mais recentes primeiro.
function obterDepoimentos() {
    var instrucao = `
        SELECT depoimento, artista, area, dtResposta
        FROM resposta
        WHERE depoimento IS NOT NULL AND TRIM(depoimento) <> ''
        ORDER BY dtResposta DESC
        LIMIT 50;
    `;
    return database.executar(instrucao);
}

// obterRanking: agrupa por artista e retorna número de menções, horas médias
// e impacto médio (0..100).
function obterRanking() {
    var instrucao = `
        SELECT artista,
               COUNT(*) AS mencoes,
               ROUND(AVG(horas), 1) AS horas_medias,
               ROUND(AVG(impacto) / 5 * 100, 1) AS impacto_medio
        FROM resposta
        GROUP BY artista
        ORDER BY mencoes DESC, artista ASC;
    `;
    return database.executar(instrucao);
}

// obterHorasImpacto: retorna, por nota de impacto (1..5), a quantidade e a
// média de horas ouvidas. Usado para montar o gráfico horas x impacto.
function obterHorasImpacto() {
    var instrucao = `
        SELECT impacto AS nota, COUNT(*) AS quantidade, ROUND(AVG(horas), 1) AS horas_media
        FROM resposta
        GROUP BY impacto
        ORDER BY impacto ASC;
    `;
    return database.executar(instrucao);
}

// obterArtistasSimples: retorna só o campo artista de todas as respostas
// (usado para buscas simples / contagens no controller).
function obterArtistasSimples() {
    var instrucao = `
        SELECT artista FROM resposta;
    `;
    return database.executar(instrucao);
}

// obterAreasImpacto: retorna as áreas com a média de impacto para cada uma.
function obterAreasImpacto() {
    var instrucao = `
        SELECT area,
               COUNT(*) AS respostas,
               ROUND(AVG(impacto) / 5 * 100, 1) AS impacto_medio
        FROM resposta
        GROUP BY area
        ORDER BY impacto_medio DESC, area ASC;
    `;
    return database.executar(instrucao);
}

module.exports = {
    cadastrar,
    listar,
    obterAgregadosArtistas,
    obterAgregadosAreas,
    obterKpis,
    obterDepoimentos,
    obterRanking,
    obterHorasImpacto,
    obterArtistasSimples,
    obterAreasImpacto
};
