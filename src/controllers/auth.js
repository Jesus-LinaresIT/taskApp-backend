import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const register = async (req, res) => {
   try {
      const { username, password, role } = req.body;
      const hashed = await bcrypt.hash(password, 10);
      const user = new User({ username, password: hashed, role })
      await user.save();

      res.json({ msg: "User created" });

   } catch (error) {
      res.status(500).json({ error: error.message })
   }
}

export const login = async (req, res) => {
   try {
      const { username, password } = req.body;
      const user = await User.findOne({ username })

      if(!user) return res.status(404).json({ error: "User not found" })

      const isMatch = await bcrypt.compare(password, user.password);

      if(!isMatch) return res.status(401).json({ error: "Invalidates Credentials" })

      const token = jwt.sign(
         {id: user.id, role: user.role},
         process.env.JWT_SECRET,
         { expiresIn: process.env.JWT_EXPIRES_IN }
      )

      res.json({ token })
   } catch (error) {
      res.status(500).json({ error: error.message })
   }

};