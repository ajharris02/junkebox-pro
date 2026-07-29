import express from "express";
const router = express.Router();
export default router;

import { getTrackById, getPlaylistsByTrackId } from "#db/queries/tracks";
import requireUser from "#middleware/requireUser";

router.get("/:id/playlists", requireUser, async (req, res) => {
  const { id } = req.params;
  const track = await getTrackById(id);

  if (!track) {
    return res.status(404).send("Track not found.");
  }

  const playlists = await getPlaylistsByTrackId(id);

  res.send(playlists);
});
