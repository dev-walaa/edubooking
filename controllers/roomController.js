import { Room, Booking } from "../models/index.js";

const notFound = (res) =>
  res.status(404).render("error", { message: "Room not found" });

export const index = (req, res, next) => {
  const { search, type } = req.query;
  const where = {};
  if (search) where.Roomname = search;
  if (type) where.Roomtype = type;

  Room.findAll({ where })
    .then((rooms) => {
      res.render("rooms/index", { rooms, search, type });
    })
    .catch((err) => next(err));
};

export const show = (req, res, next) => {
  Room.findOne({ where: { id: req.params.id } })
    .then((room) => {
      if (!room) return notFound(res);
      res.render("rooms/show", { room });
    })
    .catch((err) => next(err));
};

export const newForm = (req, res) => {
  res.render("rooms/form", { room: null });
};

export const create = (req, res, next) => {
  Room.create(req.body)
    .then(() => {
      res.redirect("/rooms");
    })
    .catch((err) => next(err));
};

export const editForm = (req, res, next) => {
  Room.findOne({ where: { id: req.params.id } })
    .then((room) => {
      if (!room) return notFound(res);
      res.render("rooms/form", { room });
    })
    .catch((err) => next(err));
};

export const update = (req, res, next) => {
  Room.update(req.body, { where: { id: req.params.id } })
    .then(([count]) => {
      if (count === 0) return notFound(res);
      res.redirect(`/rooms/${req.params.id}`);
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
        res.redirect("/rooms");
      });
    })
    .catch((err) => next(err));
};