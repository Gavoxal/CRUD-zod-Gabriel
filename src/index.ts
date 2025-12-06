import express, { Application, Request, Response } from 'express';
import { connectDatabase, sequelize } from './config/database.ts';
import cors from 'cors';
import dotenv from 'dotenv';
import { env } from './config/env.js';
import ProductoModel from './model/producto.model.ts';
import productoRoutes from './routes/producto.routes.js';

dotenv.config();

const PORT = process.env.PORT || 4000;
const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.get('/test-modelo', async (req, res) => {
  try {
    const productos = await ProductoModel.findAll();
    res.json({
      message: 'Modelo funcionando',
      total: productos.length,
      productos: productos.map(p => ({
        id: p.id,
        nombre: p.nombre,
        precio: Number(p.precio)
      }))
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


// Conectar la base de datos solo UNA VEZ al iniciar el servidor


// Health check sin reconectar
app.get('/health', (req: Request, res: Response) => {
  const dbStatus = sequelize ? 'conectado' : 'desconectado';

  res.json({
    status: 'ok',
    database: dbStatus
  });
});

app.use('/api/productos', productoRoutes);

async function startServer() {
  await connectDatabase();
  app.listen(env.PORT, () => {
    console.log(` Servidor en http://localhost:${env.PORT}`);
  });
}


startServer();



export default app;
