import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Task = sequelize.define("Task", {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
   },
   title: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
   },
   completed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
   },
   }, {
   timestamps: true,
   tableName: "task",
   });

Task.belongsTo(User, {foreignKey: "userId"});
User.hasMany(Task, { foreignKey: "userId" });

export default Task;
