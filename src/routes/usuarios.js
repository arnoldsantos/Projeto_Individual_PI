var express = require("express");
var router = express.Router();

var usuarioController = require("../controllers/usuarioController");

// Rotas de usuário: cadastro e autenticação. O controller valida e chama o
// modelo para executar as operações no banco.
router.post("/cadastrar", function (req, res) {
    usuarioController.cadastrar(req, res);
})

router.post("/autenticar", function (req, res) {
    usuarioController.autenticar(req, res);
});

module.exports = router;
