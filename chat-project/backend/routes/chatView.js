// routes/chatView.js
import express from 'express';
import { getPool } from '../db.js';

const router = express.Router();

// Exporta al final para evitar problemas de importación circular
export default router;

/**
 * POST /api/chat/messages
 * Inserta un nuevo mensaje en la base de datos
 */
router.post('/messages', async (req, res) => {
  try {
    const { Cod_Sala, Login_Emisor, Contenido } = req.body;

    if (!Cod_Sala || !Login_Emisor || !Contenido) {
      return res.status(400).json({ error: 'Datos incompletos' });
    }

    const pool = await getPool();

    await pool.request()
      .input('Cod_Sala', Cod_Sala)
      .input('Login_Emisor', Login_Emisor)
      .input('Contenido', Contenido)
      .query(`
        INSERT INTO dbo.Chat_Mensaje (Cod_Sala, Login_Emisor, Contenido, Fecha_Envio, Estado)
        VALUES (@Cod_Sala, @Login_Emisor, @Contenido, GETDATE(), 1)
      `);

    return res.json({ ok: true, msg: 'Mensaje insertado correctamente' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al insertar mensaje en la base de datos' });
  }
});

/**
 * GET /api/chat/messages
 * Obtiene mensajes de una sala específica
 * Query params:
 *   - Cod_Sala (opcional)
 *   - limit (opcional, default 50)
 *   - order (asc|desc, opcional, default asc)
 */
router.get('/messages', async (req, res) => {
  try {
    const { Cod_Sala, limit ='1000' , order = 'asc' } = req.query;
    if (!Cod_Sala) {
      return res.status(400).json({ error: 'Falta Cod_Sala en la consulta' });
    }

    const pool = await getPool();

    const result = await pool.request()
      .input('Cod_Sala', Cod_Sala)
      .input('limit', parseInt(limit))
      .query(`
        SELECT TOP (@limit) *
        FROM dbo.Chat_Mensaje
        WHERE Cod_Sala = @Cod_Sala
        ORDER BY Fecha_Envio ${order.toLowerCase() === 'desc' ? 'DESC' : 'ASC'}
      `);

    res.json(result.recordset);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener los mensajes' });
  }
});
