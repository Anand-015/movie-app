import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const BASE_URL = "https://www.omdbapi.com/";

export const fetchMovie = async (movieName) => {
  try {
    const { data } = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        t: movieName,
      },
    });

    return data;
  } catch (error) {
    console.error(error);
  }
};

export const searchMovies = async (movieName) => {
  try {
    const { data } = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        s: movieName,
      },
    });

    return data;
  } catch (error) {
    console.error(error);
  }
};