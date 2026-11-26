var express = require("express");
var router = express.Router();

// Rota raiz: geralmente renderiza a view index (ou serve o index estático).
router.get("/", function (req, res) {
    res.render("index");
});

module.exports = router;
