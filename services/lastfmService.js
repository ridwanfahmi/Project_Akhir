const axios = require('axios');

const LASTFM_API_KEY = process.env.LASTFM_API_KEY;
const BASE_URL = 'http://ws.audioscrobbler.com/2.0/';

exports.getTopTracks = async (limit = 10) => {
  if (!LASTFM_API_KEY) {
    throw new Error("LASTFM_API_KEY is not set in environment variables");
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        method: 'chart.gettoptracks',
        api_key: LASTFM_API_KEY,
        format: 'json',
        limit: limit
      }
    });

    if (response.data.error) {
      throw new Error(response.data.message);
    }

    // Map to our Song structure
    const tracks = response.data.tracks.track.map(track => ({
      title: track.name,
      artist: track.artist.name,
      // Last.fm tracks often don't have album info in this chart call, or it's limited
      // We'll leave album empty or maybe fetch details if needed, but for now simple title/artist is enough
      album: track.image && track.image.length > 0 ? "Last.fm Top 50" : "",
      previewUrl: track.url
    }));

    return tracks;
  } catch (error) {
    console.error("Error fetching data from Last.fm:", error.message);
    throw error;
  }
};
