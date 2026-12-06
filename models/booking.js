import connection from "../config/database";
import { DataTypes } from "sequelize";
const Booking= connection.define("Booking",{
    id:{
        type: DataTypes.STRING,
        primaryKey: true
    },
    bookingdate:{
        type: DataTypes.DATE,
        allowNull: {args: false, msg: "bookingdate is required"}
    },
    starttime:{
        type: DataTypes.STRING,
        allowNull: {args: false, msg: "starttime is required"}
    },
    endtime:{   
        type: DataTypes.STRING,
        allowNull: {args: false, msg: "endtime is required"}
    },
    status:{
        type: DataTypes.STRING,
        defaultValue: "pending"
    }
})
    export default Booking; 