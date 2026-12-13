import { Room, Booking } from "../models/index.js";
import { allSlots } from "../utils/slot.js";

export const listRooms = (req, res, next) => {
  const { type } = req.query;
  const where = type ? { Roomtype: type } : {};

  Room.findAll({ where })
    .then((rooms) => {
      res.set("X-Total-Count", rooms.length);
      res.json(rooms);
    })
    .catch((err) => next(err));
};

export const getRoom = (req, res, next) => {
  Room.findOne({ where: { id: req.params.id } })
    .then((room) => {
      if (!room) return res.status(404).json({ error: "Room not found" });
      res.json(room);
    })
    .catch((err) => next(err));
};

export const roomSlots = (req, res, next) => {
  const { date } = req.query;
  if (!date) {
    return res.status(400).json({ error: "Please choose a date." });
  }

  Booking.findAll({ where: { roomId: req.params.id, bookingDate: date } })
    .then((bookings) => {
      const taken = bookings.map((b) => String(b.startTime).slice(0, 5));
      const slots = allSlots().map((s) => ({
        start: s.start,
        end: s.end,
        available: !taken.includes(s.start),
      }));
      res.json({ slots });
    })
    .catch((err) => next(err));
};