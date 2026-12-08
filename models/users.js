import connection from "../config/database.js";    
import { DataTypes } from "sequelize";
const User= connection.define("User",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name:{
        type: DataTypes.STRING,
        unique: true,
        allowNull: {args: false, msg: "name is required"}
    },
    password:{
        type: DataTypes.STRING,
        allowNull: {args: false, msg: "password is required"}
    },
    role:{
        type: DataTypes.STRING,
        defaultValue: "student"
    }});
    export default User;    