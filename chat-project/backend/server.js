import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import chatViewRoutes from './routes/chatView.js';
import loginRoutes from './routes/login.js';
import mensajesRoutes from './routes/mensajes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/chat', chatViewRoutes);
app.use('/api', loginRoutes);
app.use('/api/mensajes', mensajesRoutes);

// Health
app.get('/', (req, res) => res.send('Backend activo'));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server en puerto ${port}`));
