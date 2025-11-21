import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import clienteRoutes from "./routes/clienteRoutes.js";
import inventarioRoutes from "./routes/inventarioRoutes.js";
import rutaRoutes from "./routes/rutaRoutes.js";
import tareaRoutes from "./routes/tareaRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import ventaRoutes from "./routes/ventaRoutes.js";

// ✅ Configurar dotenv UNA SOLA VEZ
dotenv.config();

console.log('🔍 MONGO_URI:', process.env.MONGO_URI); // Para debuggear

const app = express();

// ✅ CORS CONFIGURADO CORRECTAMENTE
app.use(cors({
  origin: ["http://localhost:4200", "http://127.0.0.1:4200"],  // frontend Angular
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.use(express.json());

// 🔗 Conectar a MongoDB
connectDB();

// 🚏 Rutas principales (no se tocan)
app.use("/api/clientes", clienteRoutes);
app.use("/api/inventario", inventarioRoutes);
app.use("/api/rutas", rutaRoutes);
app.use("/api/tareas", tareaRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/ventas", ventaRoutes);

// 🚀 Servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en el puerto ${PORT}`));