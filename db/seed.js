import db from "#db/client";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 1; i <= 20; i++) {
    await createTrack("Track " + i, i * 50000);
  }
  const billy = await createUser("billy", "password123");

  const playlist1 = await createPlaylist(
    "Billy Playlist",
    "Billy favorite tracks",
    billy.id,
  );
  for (let i = 1; i <= 5; i++) {
    await createPlaylistTrack(playlist1.id, i);
  }
  const sarah = await createUser("sarah", "password456");

  const sarahPlaylist = await createPlaylist(
    "Sarah Playlist",
    "Sarah favorite tracks",
    sarah.id,
  );

  for (let i = 6; i <= 10; i++) {
    await createPlaylistTrack(sarahPlaylist.id, i);
  }
}
