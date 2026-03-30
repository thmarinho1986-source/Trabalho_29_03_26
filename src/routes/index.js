const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const validateUser = require("../middlewares/validateUser");

// GET - Listar todos os usuários
router.get("/users", userController.fetchAllUsers);

// GET - Usuário por ID
router.get("/users/:id", userController.fetchUserById);

// POST - Criar usuário
router.post("/users", validateUser, userController.addNewUser);

// PUT - Atualizar usuário
router.put("/users/:id", validateUser, userController.modifyUser);

// DELETE - Deletar usuário
router.delete("/users/:id", userController.removeUser);

module.exports = router;
