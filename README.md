# Rap é Compromisso

> Como o rap impacta a vida das pessoas — uma pesquisa que vira dados.

**Rap é Compromisso** é uma aplicação web de pesquisa e visualização de dados que coleta como o rap transforma a vida de quem ouve e transforma as respostas em um dashboard. O projeto nasceu como trabalho individual do 1º semestre de Ciência da Computação na **SPTech (São Paulo Tech School)**.

Cada participante se cadastra, escolhe a área da vida mais impactada pelo rap, indica o artista que mais o marcou, dá uma nota de impacto (1 a 5), informa uma estimativa de horas semanais e deixa um depoimento. A partir dessas respostas, a aplicação gera KPIs, gráficos, ranking de artistas e um mural de depoimentos.

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Como rodar localmente](#como-rodar-localmente)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Banco de dados](#banco-de-dados)
- [Rotas da API](#rotas-da-api)
- [Scripts](#scripts)
- [Objetivos de Desenvolvimento Sustentável](#objetivos-de-desenvolvimento-sustentável)
- [Autor](#autor)
- [Licença](#licença)

---

## Sobre o projeto

Para muita gente o rap é mais que trilha sonora: é escola, espelho e voz. A premissa do projeto é simples — o rap molda como as pessoas pensam, estudam, se expressam e se enxergam. Aqui essa ideia vira pergunta, formulário e dado.

O site também apresenta a seção **"As minas do rap"**, destacando artistas mulheres do rap nacional (Duquesa, Ebony, Slipmami, Tasha & Tracie, Ajuliacosta e NandaTsunami) e o impacto delas na cena e na vida do público.

## Funcionalidades

- Cadastro e login de usuários com validações no front-end e no back-end.
- Formulário de pesquisa vinculado ao usuário logado:
  - área da vida mais impactada (com opção **Outra**);
  - artista que mais marcou;
  - nota de impacto de 1 a 5;
  - estimativa de horas ouvidas por semana (0 a 168);
  - depoimento de até 280 caracteres.
- Dashboard com atualização automática:
  - KPIs (total de respostas, impacto médio, horas médias e área mais impactada);
  - gráfico de áreas mais impactadas;
  - gráfico de horas × impacto;
  - ranking de artistas;
  - mural de depoimentos (sem expor nome nem e-mail).
- Selo "citada X vezes" nos cards das minas, calculado a partir das respostas.
- Estados de carregando, erro e "ainda sem respostas".

## Tecnologias

**Front-end:** HTML5, CSS3, JavaScript (vanilla) e [Chart.js](https://www.chartjs.org/)
**Back-end:** Node.js, Express, `mysql2`, `dotenv`, `cors`
**Banco de dados:** MySQL
**Ambiente:** VM Linux
**Desenvolvimento:** Nodemon

## Estrutura do projeto

```
web-data-viz/
├── app.js                  # Entrada da aplicação (Express, middlewares, rotas)
├── package.json
├── public/                 # Arquivos estáticos servidos pelo Express
│   ├── index.html          # Página principal (site + formulário + dashboard)
│   ├── cadastro.html
│   ├── login.html
│   ├── minas.html          # Perfis das artistas
│   ├── style.css
│   ├── css/estilo.css
│   ├── img/                # Logos e fotos das artistas
│   └── js/
│       ├── sessao.js       # Sessão, menu e validações compartilhadas
│       └── dashboard.js    # Requisições à API e gráficos
├── scripts/
│   ├── setup_db.js         # Cria as tabelas do banco
│   └── test_api.js         # Teste rápido de cadastro/autenticação
└── src/
    ├── routes/             # Definição das rotas
    ├── controllers/        # Validação e regras de negócio
    ├── models/             # Consultas SQL
    └── database/config.js  # Conexão com o MySQL
```

A aplicação segue o padrão **`routes → controller → model`**: as rotas delegam para os controllers, que validam os dados e chamam os models responsáveis pelas queries.

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- [MySQL](https://www.mysql.com/) 8 ou superior
- Git

## Como rodar localmente

### 1. Clone o repositório

```bash
git clone https://github.com/arnoldsantos/Projeto_Individual_PI.git
cd Projeto_Individual_PI
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env.dev` na raiz do projeto (use o modelo abaixo) e ajuste os dados de conexão do seu MySQL:

```env
AMBIENTE_PROCESSO=desenvolvimento

DB_HOST=localhost
DB_DATABASE=rap_compromisso
DB_USER=seu_usuario
DB_PASSWORD="sua_senha"
DB_PORT=3306

APP_PORT=3333
APP_HOST=localhost
```

> O `app.js` usa `.env.dev` no modo de desenvolvimento e `.env` no modo de produção. Os arquivos `.env` e `.env.dev` estão no `.gitignore` e **não devem ser commitados**.

### 4. Crie o banco de dados

Crie o schema no MySQL (ex.: `CREATE DATABASE rap_compromisso;`) e execute o script que cria as tabelas:

```bash
node scripts/setup_db.js
```

### 5. Rode a aplicação

```bash
# produção
npm start

# desenvolvimento (recarrega automaticamente)
npm run dev
```

Acesse **http://localhost:3333**.

## Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `AMBIENTE_PROCESSO` | `desenvolvimento` ou `producao` |
| `DB_HOST` | Host do MySQL |
| `DB_DATABASE` | Nome do banco de dados |
| `DB_USER` | Usuário do banco |
| `DB_PASSWORD` | Senha do banco (use aspas se tiver caracteres especiais) |
| `DB_PORT` | Porta do MySQL (padrão `3306`) |
| `APP_PORT` | Porta do servidor da aplicação |
| `APP_HOST` | Host do servidor da aplicação |

## Banco de dados

O projeto utiliza duas tabelas:

**`usuario`**

| Coluna | Tipo | Observação |
|---|---|---|
| `id` | INT | Chave primária, auto incremento |
| `nome` | VARCHAR(100) | Obrigatório |
| `email` | VARCHAR(100) | Único e obrigatório |
| `senha` | VARCHAR(255) | Obrigatório |

**`resposta`**

| Coluna | Tipo | Observação |
|---|---|---|
| `idResposta` | INT | Chave primária, auto incremento |
| `fk_usuario` | INT | Chave estrangeira para `usuario.id` |
| `area` | VARCHAR(40) | Área impactada |
| `area_outra` | VARCHAR(40) | Preenchido quando a área é "Outra" |
| `artista` | VARCHAR(80) | Artista que mais marcou |
| `impacto` | TINYINT | Nota de 1 a 5 |
| `horas` | DECIMAL(8,2) | Estimativa de horas por semana |
| `depoimento` | VARCHAR(280) | Depoimento opcional |
| `dtResposta` | DATETIME | Padrão `CURRENT_TIMESTAMP` |

## Rotas da API

### Usuários

| Método | Rota | Descrição |
|---|---|---|
| POST | `/usuarios/cadastrar` | Cadastra um usuário |
| POST | `/usuarios/autenticar` | Autentica e retorna os dados do usuário |

### Respostas

| Método | Rota | Descrição |
|---|---|---|
| POST | `/respostas/cadastrar` | Registra uma resposta da pesquisa |
| GET | `/respostas/agregados` | KPIs, artistas e áreas agregadas |
| GET | `/respostas/depoimentos` | Depoimentos recentes |
| GET | `/respostas/ranking` | Ranking de artistas |
| GET | `/respostas/areas-impacto` | Áreas com impacto médio |
| GET | `/respostas/horas-impacto` | Média de horas por nota de impacto |
| GET | `/respostas/minas` | Quantas vezes cada mina foi citada |

## Scripts

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor com Node |
| `npm run dev` | Inicia com Nodemon (auto-reload) |
| `node scripts/setup_db.js` | Cria/valida as tabelas do banco |
| `node scripts/test_api.js` | Testa cadastro e autenticação de usuário |

## Objetivos de Desenvolvimento Sustentável

O projeto dialoga com os seguintes ODS da ONU:

- **ODS 3 — Saúde e Bem-Estar:** autoestima, saúde mental e acolhimento por meio da música.
- **ODS 4 — Educação de Qualidade:** senso crítico, escrita, linguagem e repertório cultural.
- **ODS 5 — Igualdade de Gênero:** valorização e protagonismo das mulheres no rap nacional.
- **ODS 10 — Redução das Desigualdades:** visibilidade de vivências periféricas e inclusão social.

## Autor

**Arnold Silva** — Ciência da Computação, 1º semestre · SPTech
GitHub: [@arnoldsantos](https://github.com/arnoldsantos)

## Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
