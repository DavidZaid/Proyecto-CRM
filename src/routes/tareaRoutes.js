import express from "express";
import {
  createTarea,
  getTareas
} from "../controllers/tareaController.js";

const router = express.Router();

router.post("/", createTarea);
router.get("/", getTareas);

export default router;
