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
        allowNull: {args: false, msg: "bookingdate is required"}
    },
    starttime:{
        type: DataTypes.DATEONLY,
        allowNull: {args: false, msg: "starttime is required"}
    },
    endtime:{   
        type: DataTypes.DATEONLY,
        allowNull: {args: false, msg: "endtime is required"}
    }
})
    export default Booking; 