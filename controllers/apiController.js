import { Room, Booking } from "../models/index.js";
import { allSlots } from "../utils/slot.js";

export const roomSlots = (req, res, next) => {
  const date = req.query.date;
  if (!date) return res.status(400).json({ error: "Date is required" });

  Booking.findAll({ where: { roomId: req.params.id, bookingDate: date } })
    .then((bookings) => {
      const slots = allSlots().map((s) => ({
        start: s.start,
        end: s.end,
        available: !bookings.some((b) => b.startTime < s.end && b.endTime > s.start),
      }));
      res.json({ slots });
    })
    .catch((err) => next(err));
};