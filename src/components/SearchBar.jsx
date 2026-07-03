import { useState } from "react";

const SearchBar = ({ setSearchTerm }) => {
  const [movie, setMovie] = useState("");

  const searchMovie = () => {
    if (movie.trim() !== "") {
      setSearchTerm(movie.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchMovie();
    }
  };

  return (
    <div className="search-container">
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search movies, series, shows..."
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
          onKeyDown={handleKeyDown}
          className="search-input"
        />
        <button onClick={searchMovie} className="search-button">
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;