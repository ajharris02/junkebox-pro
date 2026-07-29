import express from "express";
const router = express.Router();
export default router;

import {
  createPlaylist,
  getPlaylistById,
  getPlaylistsByUserId,
} from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { getTracksByPlaylistId } from "#db/queries/tracks";
import requireUser from "#middleware/requireUser";
router.use(requireUser);

router.get("/", async (req, res) => {
  const playlists = await getPlaylistsByUserId(req.user.id);
  res.send(playlists);
});

router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body is required.");

  const { name, description } = req.body;
  if (!name || !description)
    return res.status(400).send("Request body requires: name, description");

  const playlist = await createPlaylist(name, description, req.user.id);
  res.status(201).send(playlist);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const playlist = await getPlaylistById(id);
  if (req.user.id !== playlist.user_id) {
    return res.status(403).send();
  }
  res.send(playlist);
});

router.get("/:id/tracks", async (req, res) => {
  const { id } = req.params;
  const playlist = await getPlaylistById(id);
  if (!playlist) {
    res.status(404).send();
  }
  if (req.user.id !== playlist.user_id) {
    return res.status(403).send();
  }
  const tracks = await getTracksByPlaylistId(id);
  res.send(tracks);
});

router.post("/:id/tracks", async (req, res) => {
  const { id } = req.params;
  const playlist = await getPlaylistById(id);
  if (!playlist) {
    return res.status(404).send();
  }
  if (req.user.id !== playlist.user_id) {
    return res.status(403).send();
  }
  if (!req.body) return res.status(400).send("Request body is required.");

  const { trackId } = req.body;
  if (!trackId) return res.status(400).send("Request body requires: trackId");

  const playlistTrack = await createPlaylistTrack(playlist.id, trackId);
  res.status(201).send(playlistTrack);
});
