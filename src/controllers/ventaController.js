import Venta from "../models/Venta.js";

// Registrar venta
export const registrarVenta = async (req, res) => {
  try {
    const venta = new Venta(req.body);
    await venta.save();
    res.status(201).json(venta);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener todas las ventas
export const obtenerVentas = async (req, res) => {
  try {
    const ventas = await Venta.find();
    res.json(ventas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener una venta por ID
export const obtenerVenta = async (req, res) => {
  try {
    const venta = await Venta.findById(req.params.id);
    if (!venta) return res.status(404).json({ message: "Venta no encontrada" });
    res.json(venta);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Actualizar venta
export const actualizarVenta = async (req, res) => {
  try {
    const venta = await Venta.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(venta);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Eliminar venta
export const eliminarVenta = async (req, res) => {
  try {
    await Venta.findByIdAndDelete(req.params.id);
    res.json({ message: "Venta eliminada" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};