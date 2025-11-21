import express from "express";
import {
  registrarVenta,
  obtenerVentas,
  obtenerVenta,
  actualizarVenta,
  eliminarVenta
} from "../controllers/ventaController.js";

const router = express.Router();

router.get("/", obtenerVentas);
router.post("/", registrarVenta);
router.get("/:id", obtenerVenta);
router.put("/:id", actualizarVenta);
router.delete("/:id", eliminarVenta);

export default router;