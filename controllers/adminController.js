import { Room, Booking, user } from "../models/index.js";
import today from "../utils/today.js";

export const dashboard = (req, res, next) => {
  const t = today();
  Promise.all([
    Room.findAll(),
    Booking.findAll({
      include: [Room, user],
      order: [["bookingDate", "ASC"], ["startTime", "ASC"]],
    }),
  ])
    .then(([rooms, bookings]) => {
      const upcoming = bookings.filter((b) => b.bookingDate >= t);
      res.render("adminpage", { rooms, upcoming, activeCount: upcoming.length });
    })
    .catch((err) => next(err));
}; 