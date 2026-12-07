import { Op } from "sequelize";
import { Booking, Room } from "../models/index.js";

// GET /bookings: student sees own bookings, admin sees all
export const index = (req, res, next) => {
  const where = req.session.role === "admin" ? {} : { userId: req.session.userId };

  Booking.findAll({ where, include: Room })
    .then((bookings) => {
      res.render("bookings/index", { bookings });
    })
    .catch((err) => next(err));
};

// POST /bookings: create a booking after checking overlap
export const create = (req, res, next) => {
  const { roomId, bookingdate, starttime, endtime } = req.body;

  if (starttime >= endtime) {
    return res.status(400).render("error", {
      message: "End time must be after start time.",
    });
  }

  Room.findOne({ where: { id: roomId } })
    .then((room) => {
      if (!room || room.status !== "available") {
        return res.status(400).render("error", {
          message: "This room is not available.",
        });
      }

      return Booking.findOne({
        where: {
          roomId,
          bookingdate,
          starttime: { [Op.lt]: endtime },
          endtime: { [Op.gt]: starttime },
        },
      }).then((conflict) => {
        if (conflict) {
          return res.status(409).render("error", {
            message: "This room is already booked at that time.",
          });
        }

        return Booking.create({
          roomId,
          bookingdate,
          starttime,
          endtime,
          userId: req.session.userId,
        }).then(() => {
          res.redirect("/bookings");
        });
      });
    })
    .catch((err) => next(err));
};

// POST /bookings/:id/delete: owner or admin only
export const destroy = (req, res, next) => {
  Booking.findOne({ where: { id: req.params.id } })
    .then((booking) => {
      if (!booking) {
        return res.status(404).render("error", { message: "Booking not found." });
      }

      const isOwner = booking.userId === req.session.userId;
      if (!isOwner && req.session.role !== "admin") {
        return res.status(403).render("error", {
          message: "You cannot cancel this booking.",
        });
      }

      return Booking.destroy({ where: { id: req.params.id } }).then(() => {
        res.redirect("/bookings");
      });
    })
    .catch((err) => next(err));
};