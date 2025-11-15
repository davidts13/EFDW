// backend/routes/mensajes.js
import { Router } from 'express';

const router = Router();

// Ruta para enviar mensajes
router.post('/', (req, res) => {
    const { usuario, mensaje } = req.body;

    if (!usuario || !mensaje) {
        return res.status(400).json({
            error: "Faltan datos: usuario o mensaje"
        });
    }

    // Aquí normalmente guardarías en BD
    return res.json({
        ok: true,
        msg: "Mensaje recibido correctamente",
        data: {
            usuario,
            mensaje
        }
    });
});

export default router;
