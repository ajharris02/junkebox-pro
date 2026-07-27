import { createUser, getUserByUsernameAndPassword } from "#db/queries/users";
import requireBody from "#middleware/requireBody";
import { createToken } from "#utils/jwt";
import express from "express";
const usersRouter = express.Router();
export default usersRouter;

usersRouter.post(
  "/register",
  requireBody(["username", "password"]),
  async (req, res) => {
    const { username, password } = req.body;
    const user = await createUser(username, password);
    console.log("USER:", user);
    const token = createToken({ id: user.id });
    res.status(201).send(token);
  },
);
usersRouter.post(
  "/login",
  requireBody(["username", "password"]),
  async (req, res) => {
    const { username, password } = req.body;

    const user = await getUserByUsernameAndPassword(username, password);
    if (!user) {
      res.status(401).send("Invalid email or password");
    }
    const token = createToken({ id: user.id });
    res.status(200).send(token);
  },
);
