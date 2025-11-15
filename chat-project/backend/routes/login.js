import { Router } from 'express';

const router = Router();

router.post('/login', (req, res) => {
    const { usuario, contrasenia } = req.body;

    // Aquí va tu lógica real de autenticación,
    // por ahora solo respondemos algo para probar:
    if (usuario === "admin" && contrasenia === "123") {
        return res.json({
            token: "TOKEN_DE_EJEMPLO"
        });
    }

    return res.status(401).json({
        error: "Credenciales incorrectas"
    });
});

export default router;
