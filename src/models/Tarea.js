import mongoose from "mongoose";

const tareaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String },
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: "Cliente" },
  fechaFin: { type: Date },
  prioridad: { type: String, enum: ["baja", "media", "alta"], default: "media" }
}, { timestamps: true });

export default mongoose.model("Tarea", tareaSchema);
