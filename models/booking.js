import connection from "../config/database.js";
import { DataTypes } from "sequelize";
const Booking= connection.define("Booking",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    bookingdate:{
        type: DataTypes.DATEONLY,
        allowNull: false 
    },
    starttime:{
        type: DataTypes.STRING,
        allowNull: false
    },
    endtime:{   
        type: DataTypes.STRING,
        allowNull: false
    }
})
    export default Booking; 