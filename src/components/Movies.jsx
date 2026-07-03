import { useEffect, useState } from "react";
import { searchMovies } from "../utils/fetchData";
import MovieCard from "./MovieCard";
import Loader from "./Loader";

const Movies = ({ searchTerm }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovies = async () => {
      setLoading(true);

      const data = await searchMovies(searchTerm);

      if (data && data.Search) {
        setMovies(data.Search);
      } else {
        setMovies([]);
      }

      setLoading(false);
    };

    getMovies();
  }, [searchTerm]);

  if (loading) return <Loader />;

  return (
    <div className="movies-container">
      {movies.length > 0 ? (
        movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
        ))
      ) : (
        <div className="no-movies">
          <h2>No Movies Found</h2>
          <p>Try searching for a different keyword or title</p>
        </div>
      )}
    </div>
  );
};

export default Movies;