import { Room } from "../models/index.js";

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