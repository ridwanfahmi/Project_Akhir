const db = require("../models");
const Song = db.Song;
const musicService = require("../services/lastfmService");

exports.fetchSongs = async (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword) {
      return res.status(400).json({ message: "Keyword required" });
    }

    const songs = await musicService.searchSongs(keyword);

    let inserted = 0;

    for (const s of songs) {
      const [song, created] = await Song.findOrCreate({
        where: {
          title: s.name,
          artist: s.artist
        },
        defaults: {
          album: null,
          previewUrl: s.url
        }
      });

      if (created) inserted++;
    }

    res.json({
      message: "Songs fetched from Last.fm",
      fetched: songs.length,
      inserted
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
