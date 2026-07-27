import { getUserById } from "#db/queries/users";
import { verifyToken } from "#utils/jwt";

/** Attaches the user to the request if a valid token is provided */
export default async function getUserFromToken(req, res, next) {
  const authorization = req.get("authorization");
  if (!authorization || !authorization.startsWith("Bearer ")) return next();

  const token = authorization.split(" ")[1];
  try {
    const { id } = verifyToken(token);
    console.log("TOKEN ID:", id);
    const user = await getUserById(id);
    console.log("USER FOUND:", user);
    req.user = user;
    next();
  } catch (err) {
    console.log("TOKEN ERROR:", err);
    res.status(401).send("Invalid token.");
  }
}
