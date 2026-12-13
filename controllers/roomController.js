import { Room, Booking } from "../models/index.js";
import Validator from "../utils/Validator.js";

const notFound = (res) =>
  res.status(404).render("error", { message: "Room not found" });

export const index = (req, res, next) => {
  const { search, type } = req.query;
  const where = {};
  if (search) where.Roomname = search;
  if (type) where.Roomtype = type;

  Room.findAll({ where })
    .then((rooms) => {
      res.render("rooms", { rooms, search, type });
    })
    .catch((err) => next(err));
};


export const newForm = (req, res) => {
  res.render("form", { room: null, types: Validator.ROOM_TYPES, statuses: Validator.ROOM_STATUSES });
};

export const create = (req, res, next) => {
  const error = Validator.validateRoom(req.body);
if (error) {
  return res.status(400).render("form", {
    room: req.body, error,
    types: Validator.ROOM_TYPES, statuses: Validator.ROOM_STATUSES,
  });
}
  Room.create(req.body)
    .then(() => {
      res.redirect("/admin");
    })
    .catch((err) => next(err));
};

export const editForm = (req, res, next) => {
  Room.findOne({ where: { id: req.params.id } })
    .then((room) => {
      if (!room) return notFound(res);
   res.render("form", { room, types: Validator.ROOM_TYPES, statuses: Validator.ROOM_STATUSES });
    })
    .catch((err) => next(err));
};

export const update = (req, res, next) => {
  const error = Validator.validateRoom(req.body);
  if (error) {
    return res.status(400).render("form", {
      room: { ...req.body, id: req.params.id }, error,
      types: Validator.ROOM_TYPES, statuses: Validator.ROOM_STATUSES,
    });
  }
  Room.update(req.body, { where: { id: req.params.id } })
    .then(([count]) => {
      if (count === 0) return notFound(res);
      res.redirect("/admin");
    })
    .catch((err) => next(err));
};

export const destroy = (req, res, next) => {
  Booking.count({ where: { roomId: req.params.id } })
    .then((bookingsCount) => {
      if (bookingsCount > 0) {
        return res.status(400).render("error", {
          message: "Cannot delete this room because it has bookings.",
        });
      }
      return Room.destroy({ where: { id: req.params.id } }).then((deleted) => {
        if (deleted === 0) return notFound(res);
        res.redirect("/admin");
      });
    })
    .catch((err) => next(err));
};