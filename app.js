const express = require("express");
const app = express();
const path = require("path");
const mainRoutes = require("./routes/mainRoutes");

app.use(express.static("public"));

app.use("/", mainRoutes);
app.get('/proximamente', (req, res) => {
    res.sendFile(path.join(__dirname,"views",'proximamente.html'));
});
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname,"views",'login.html'));
});
app.listen(3000,'0.0.0.0',  () => {

    console.log("Servidor funcionando");

});