import { Op } from "sequelize";
import { Booking, Room } from "../models/index.js";

export const create = async (req, res, next) => {
  try {
    const { roomId, bookingdate, starttime, endtime } = req.body;

    if (starttime >= endtime) {
      return res.status(400).render("error", {
        message: "End time must be after start time.",
      });
    }

    const room = await Room.findOne({ where: { id: roomId } });
    if (!room || room.status !== "available") {
      return res.status(400).render("error", {
        message: "This room is not available.",
      });
    }

    const conflict = await Booking.findOne({
      where: {
        roomId,
        bookingdate,
        starttime: { [Op.lt]: endtime },
        endtime: { [Op.gt]: starttime },
      },
    });
    if (conflict) {
      return res.status(409).render("error", {
        message: "This room is already booked at that time.",
      });
    }

    await Booking.create({
      roomId,
      bookingdate,
      starttime,
      endtime,
      userId: req.session.userId,
    });
    res.redirect("/bookings");
  } catch (err) {
    next(err);
  }
};