import Task from "../models/Task.js";
import User from "../models/User.js";

export const getTask = async (req, res) => {
   try {
      const tasks = await Task.findAll({
         include: {
            model: User,
            attributes: ["username"]
         }
      });

      res.json(tasks);
   } catch (error) {
      res.status(500).json({ error: error.message })
   }
}


export const saveTask = async (req, res) => {
   try {

      const { title, completed } = req.body;
      const task = new Task({ title, completed, userId: req.user.id })
      await task.save();

      res.json({ msg: "Task Created" });

   } catch (error) {
      res.status(500).json({ error: error.message })
   }
}