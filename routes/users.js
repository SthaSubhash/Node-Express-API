import express from "express";
import {
  createUser,
  getUser,
  findUser,
  deleteUser,
  editUser,
} from "../controllers/users.js";

const router = express.Router();

//all routes in here are starting with /users
router.get("/", getUser);

router.post("/", createUser);

router.get("/:id", findUser);

router.delete("/:id", deleteUser);

router.patch("/:id", editUser);

export default router;
