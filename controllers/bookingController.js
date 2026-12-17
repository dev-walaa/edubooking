import { Op } from "sequelize";
import { Booking, Room, user } from "../models/index.js";
import today from "../utils/today.js";
import { findSlot } from "../utils/slot.js";
import Validator from "../utils/Validator.js";

// GET /bookings: instructor sees own bookings, admin sees all
export const index = (req, res, next) => {
  const isAdmin = req.session.role === "admin";
  const where = isAdmin ? {} : { userId: req.session.userId };
  Booking.findAll({
    where,
    include: [Room, user],
    order: [["bookingDate", "DESC"], ["startTime", "ASC"]],
  })
    .then((bookings) => {
      res.render("bookings", { bookings, isAdmin, today: today() });
    }) 
    .catch((err) => next(err));
};

// POST /bookings: create a booking after checking overlap
export const create = (req, res, next) => {
  const { roomId, bookingDate, slot } = req.body;
  const error = Validator.validateBooking({ roomId, bookingDate, slot });
  if (error) {
    return res.status(400).render("error", { message: error });
  }
  const { start: startTime, end: endTime } = findSlot(slot);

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
          bookingDate,
          startTime: { [Op.lt]: endTime },
          endTime: { [Op.gt]: startTime },
        },
      }).then((conflict) => {
        if (conflict) {
          return res.status(409).render("error", {
            message: "This room is already booked at that time.",
          });
        }

        return Booking.create({
          roomId,
          bookingDate,
          startTime,
          endTime,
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