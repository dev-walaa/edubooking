import { Booking } from "../models/index.js";
import today from "../utils/today.js";

// GET /instructor: student page with booking stats
export const dashboard = (req, res, next) => {
  Booking.findAll({ where: { userId: req.session.userId } })
    .then((bookings) => {
      const t = today();
      const upcoming = bookings.filter((b) => b.bookingDate >= t).length;

      res.render("InstructorPage", {
        stats: {
          total: bookings.length,
          upcoming,
          past: bookings.length - upcoming,
        },
      });
    })
    .catch((err) => next(err));
};