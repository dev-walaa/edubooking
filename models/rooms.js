import connection from "../config/database.js";
import { DataTypes } from "sequelize";
const Room= connection.define("Room",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true    
    },
    Roomname:{
        type: DataTypes.STRING,
        allowNull: {args: false, msg: "Roomname is required"}
    },
    Roomtype:{
        type: DataTypes.STRING,
        allowNull: {args: false, msg: "Roomtype is required"}},
    capacity:{
        type: DataTypes.INTEGER,
        allowNull: {args: false, msg: "capacity is required"}   
    },
    location:{
        type: DataTypes.STRING,
        allowNull: {args: false, msg: "location is required"}   
    },
status:{
        type: DataTypes.STRING,
        defaultValue: "available"  
    }}
)
    export default Room;