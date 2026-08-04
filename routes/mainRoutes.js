const path = require("path");
const express = require("express");

const router = express.Router();

 router.get("/", (req, res) => {

      res.sendFile(path.join(__dirname, "..", "views", "index.html"));
 });
router.post("/", (req, res) => {

      // Aquí se recibirán y procesarán los datos enviados por el formulario...
      res.redirect("/");

});
module.exports = router;