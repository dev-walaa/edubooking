import connection from "../config/database.js";
import { DataTypes } from "sequelize";
const Booking= connection.define("Booking",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    bookingDate:{
        type: DataTypes.DATEONLY,
        allowNull: false 
    },
    startTime:{
        type: DataTypes.STRING,
        allowNull: false
    },
    endTime:{   
        type: DataTypes.STRING,
        allowNull: false
    }
})
    export default Booking; 