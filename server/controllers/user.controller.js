import User from "../models/user.model.js";
import errorHandler from "./error.controller.js";

const create = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = new User({ name, email, password });
    await user.save();

    return res.status(200).json({ message: "Successfully signed up!" });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const list = async (req, res) => {
  try {
    const users = await User.find().select("name email updated created");
    return res.json(users);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    req.profile = user;
    return next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve user" });
  }
};

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  created: user.created,
  updated: user.updated,
});

const read = (req, res) => {
  return res.json(publicUser(req.profile));
};

const update = async (req, res) => {
  try {
    const user = req.profile;
    const { name, email, password } = req.body;

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (password !== undefined) user.password = password;

    user.updated = Date.now();
    await user.save();

    return res.json(publicUser(user));
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const remove = async (req, res) => {
  try {
    await req.profile.deleteOne();
    return res.json({ message: "User deleted." });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});
    return res.json({ deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

export default { create, list, userByID, read, update, remove, removeAll };