const express = require("express");
const app = express();
const path = require("path");
const mainRoutes = require("./routes/mainRoutes");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/", mainRoutes);
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname,"views",'login.html'));
});


app.listen(3000, () => {
    console.log("Servidor funcionando");
});


 