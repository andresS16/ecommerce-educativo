const path = require("path");
const express = require("express");
const productos = require("../data/productos.json");

const router = express.Router();

router.get("/", (req, res) => {
    res.render("index");
});
router.post("/", (req, res) => {
    //   console.log(req.body);
      console.log(req.body.email);
      console.log("Contraseña: " + req.body.password);

      // Aquí se recibirán y procesarán los datos enviados por el formulario...
       const { email, password } = req.body;

    if (email === "admin@gmail.com" && password === "1234") {

        res.redirect("/");

    } else {

        res.send("Correo o contraseña incorrectos.");

    }
      
});
router.get("/producto", (req, res) => {

    const id = req.query.id;

    const producto = productos.find(p => p.id == id);
       res.render("detalle", { producto });

});

module.exports = router;