import user from "./users.js";
import Booking from "./booking.js";
import Room from "./room.js";
import connection from "../config/database.js";
 user.hasMany(Booking, { foreignKey: "userId" });
 Booking.belongsTo(user, { foreignKey: "userId" });

 Room.hasMany(Booking, { foreignKey: "roomId" });
 Booking.belongsTo(Room, { foreignKey: "roomId" });

    export { user, Booking, Room, connection };