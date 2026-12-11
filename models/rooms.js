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
        allowNull: false
    },
    Roomtype:{
        type: DataTypes.STRING,
        allowNull: false},
    capacity:{
        type: DataTypes.INTEGER,
        allowNull: false   
    },
    location:{
        type: DataTypes.STRING,
        allowNull:false   
    },
status:{
        type: DataTypes.STRING,
        defaultValue: "available"  
    }}
)
    export default Room;