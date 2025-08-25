import { Router } from "express";
import { verifyToken, isAdmin } from "../middlewares/auth.js";

const router = Router();

let tasks = [
   {id: 1, title: "Work initial", userId: "admin"}
]

router.get("/", verifyToken, (req, res) => {
   res.json(tasks);
})


router.post("/", verifyToken, isAdmin, (req, res) => {
   const { title } = req.body;
   const newTask = { id: Date.now(), title, userId: req.user.id };
   tasks.push(newTask);
   res.json(newTask);
})

export default router;