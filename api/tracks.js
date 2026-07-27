import express from "express";
const router = express.Router();
export default router;

import {
  getTracks,
  getTrackById,
  getPlaylistsByTrackId,
} from "#db/queries/tracks";
import requireUser from "#middleware/requireUser";
router.use(requireUser);
router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});
router.get("/:id/playlists", async (req, res) => {
  const track = await getTrackById(req.params.id);

  if (!track) {
    return res.status(404).send("Track not found.");
  }

  const playlists = await getPlaylistsByTrackId(req.params.id);

  res.send(playlists);
});

router.get("/:id", async (req, res) => {
  const track = await getTrackById(req.params.id);
  if (!track) return res.status(404).send("Track not found.");
  res.send(track);
});
