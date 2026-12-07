import { Op } from "sequelize";
import { Room } from "../models/index.js";

const notFound = (res) =>
  res.status(404).render("error", { message: "Room not found"});

export const index = async (req, res, next) => {
  try {
    const { search, type } = req.query;
    const where = {};
    if (search) where.Roomname = { [Op.like]: `%${search}%` };
    if (type) where.Roomtype = type;
    const rooms = await Room.findAll({ where });
    res.render("rooms/index", { rooms, search, type });
  } catch (err) {
    next(err);
  }
};

export const show = async (req, res, next) => {
  try {
    const room = await Room.findOne({ where: { id: req.params.id } });
    if (!room) return notFound(res);
    res.render("rooms/show", { room });
  } catch (err) {
    next(err);
  }
};

export const newForm = (req, res) => {
  res.render("rooms/form", { room: null });
};

export const create = async (req, res, next) => {
  try {
    await Room.create(req.body);
    res.redirect("/rooms");
  } catch (err) {
    next(err);
  }
};

export const editForm = async (req, res, next) => {
  try {
    const room = await Room.findOne({ where: { id: req.params.id } });
    if (!room) return notFound(res);
    res.render("rooms/form", { room });
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const [count] = await Room.update(req.body, {
      where: { id: req.params.id },
    });
    if (count === 0) return notFound(res);
    res.redirect(`/rooms/${req.params.id}`);
  } catch (err) {
    next(err);
  }
};

export const destroy = async (req, res, next) => {
  try {
    const deleted = await Room.destroy({ where: { id: req.params.id } });
    if (deleted === 0) return notFound(res);
    res.redirect("/rooms");
  } catch (err) {
    next(err);
  }
};