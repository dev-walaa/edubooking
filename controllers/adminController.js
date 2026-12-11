import { Room, Booking } from "../models/index.js";

export const dashboard = (req, res, next) => {
  Promise.all([Room.findAll(), Booking.findAll({ include: Room })])
    .then(([rooms, bookings]) => {
      res.render("adminpage", { rooms, bookings });
    })
    .catch((err) => next(err));
};