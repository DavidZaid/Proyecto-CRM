import mongoose from "mongoose";

const ventaSchema = new mongoose.Schema({
  cliente: { type: String, required: true },
  producto: { type: String, required: true },
  cantidad: { type: Number, required: true },
  precio: { type: Number, required: true },
  total: { type: Number, required: true },
  fecha: { type: String },
  fechaVenta: { type: Date, default: Date.now }
});

const Venta = mongoose.model("Venta", ventaSchema);
export default Venta;