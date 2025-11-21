import Tarea from "../models/Tarea.js";

export const createTarea = async (req, res) => {
  try {
    const tarea = await Tarea.create(req.body);
    res.status(201).json(tarea);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTareas = async (req, res) => {
  const tareas = await Tarea.find().populate("cliente");
  res.json(tareas);
};
