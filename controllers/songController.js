const db = require("../models");
const Song = db.Song;
const { Op } = require("sequelize");
const lastFmService = require("../services/lastFmService");

exports.getAllSongs = async (req, res) => {
  const keyword = req.query.q;

  let condition = {};
  if (keyword) {
    condition = {
      [Op.or]: [
        { title: { [Op.like]: `%${keyword}%` } },
        { artist: { [Op.like]: `%${keyword}%` } }
      ]
    };
  }

  const songs = await Song.findAll({
    where: condition,
    order: [["createdAt", "DESC"]]
  });

  res.json({
    total: songs.length,
    data: songs
  });
};

exports.createSong = async (req, res) => {
  const song = await Song.create(req.body);
  res.status(201).json(song);
};

exports.updateSong = async (req, res) => {
  const { id } = req.params;
  await Song.update(req.body, { where: { id } });
  res.json({ message: "Song updated" });
};

exports.deleteSong = async (req, res) => {
  const { id } = req.params;
  await Song.destroy({ where: { id } });
  res.json({ message: "Song deleted" });
};

exports.syncSongs = async (req, res) => {
  try {
    const tracks = await lastFmService.getTopTracks(20); // Fetch top 20
    const savedSongs = [];

    for (const track of tracks) {
      // Check if song already exists to avoid duplicates
      const exists = await Song.findOne({
        where: {
          title: track.title,
          artist: track.artist
        }
      });

      if (!exists) {
        const newSong = await Song.create(track);
        savedSongs.push(newSong);
      }
    }

    res.json({
      message: `Sync successful. Added ${savedSongs.length} new songs.`,
      added: savedSongs
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
