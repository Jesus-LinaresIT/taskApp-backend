import { Router } from "express";
import { verifyToken, isAdmin } from "../middlewares/auth.js";
import { getTask, saveTask } from "../controllers/task.js";

const router = Router();

let tasks = [
   {id: 1, title: "Work initial", userId: "admin"}
]

router.get("/", verifyToken, getTask)

router.post("/", verifyToken, isAdmin, saveTask)

export default router;