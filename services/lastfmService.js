const axios = require("axios");

const API_KEY = process.env.LASTFM_API_KEY;

exports.searchSongs = async (keyword) => {
  const url = "https://ws.audioscrobbler.com/2.0/";

  const response = await axios.get(url, {
    params: {
      method: "track.search",
      track: keyword,
      api_key: API_KEY,
      format: "json",
      limit: 10
    }
  });

  return response.data.results.trackmatches.track;
};
