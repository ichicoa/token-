const express = require("express");
const jwt = require("jsonwebtoken");

const verificarToken = require("../middleware/auth");

const router = express.Router();

// Usuario prueb

const usuario = {
    email: "admin@gmail.com",
    password: "123456"
};

// login

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (email !== usuario.email) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }

    if (password !== usuario.password) {
        return res.status(401).json({
            mensaje: "Contraseña incorrecta"
        });
    }

    const token = jwt.sign(
        {
            email: usuario.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );

    res.json({
        mensaje: "Login exitoso",
        token
    });

});

// Endpoint protegido
router.get("/perfil", verificarToken, (req, res) => {

    res.json({
        mensaje: "Bienvenido",
        usuario: req.usuario
    });

});

module.exports = router;