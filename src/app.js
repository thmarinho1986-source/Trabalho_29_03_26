const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/index");
const carRoutes = require("./routes/carRoutes");
const logger = require("./middlewares/logger");

const app = express();

//Middleware que Intercepta o JSON
app.use(express.json());

//Middleware Global
app.use(logger);

// Middleware CORS
app.use(cors());

//Rotas Users
app.use("/api", userRoutes);

//Rotas Cars
app.use("/api", carRoutes);

module.exports = app;
