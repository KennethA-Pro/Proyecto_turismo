const express = require("express");
const router = express.Router();

// Usuario simulado (fake)
const fakeUser = {
  id: 1,
  name: "David",
  email: "test@test.com",
  password: "123456"
};

// LOGIN SIMULADO
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Validación básica
  if (!email || !password) {
    return res.status(400).json({
      message: "Email y contraseña son obligatorios"
    });
  }

  // Simulación de validación
  if (email === fakeUser.email && password === fakeUser.password) {
    return res.json({
      message: "Login exitoso",
      user: {
        id: fakeUser.id,
        name: fakeUser.name,
        email: fakeUser.email
      },
      token: "fake-jwt-token-123456"
    });
  }

  return res.status(401).json({
    message: "Credenciales incorrectas"
  });
});

module.exports = router;
