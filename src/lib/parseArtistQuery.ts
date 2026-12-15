export type ArtistQuery =
  | { ok: true; label: string }
  | { ok: false; error: string };

const LOOKS_LIKE_LINK = /^(https?:\/\/|www\.|[\w-]+(\.[\w-]+)+\/)/i;
const SPOTIFY_LINK = /^(https?:\/\/)?open\.spotify\.com\/\S+/i;
const SPOTIFY_URI = /^spotify:\w+:\w+/i;

export function parseArtistQuery(input: string): ArtistQuery {
  const value = input.trim().replace(/\s+/g, " ");

  if (!value) {
    return { ok: false, error: "Enter an artist name or paste a Spotify link." };
  }
  if (SPOTIFY_LINK.test(value) || SPOTIFY_URI.test(value)) {
    return { ok: true, label: "your Spotify link" };
  }
  if (LOOKS_LIKE_LINK.test(value)) {
    return {
      ok: false,
      error: "That isn’t a Spotify link. Paste one from open.spotify.com, or type the artist name.",
    };
  }
  return { ok: true, label: value };
}
