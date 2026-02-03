const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static("public"));

app.get("/api/movies", async (req, res) => {
  const search = req.query.search || "";

  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/popular",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          language: "id-ID",
          page: 1
        }
      }
    );

    let movies = response.data.results;

    // fitur search (filter judul)
    if (search) {
      movies = movies.filter(movie =>
        movie.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data film" });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
