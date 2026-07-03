const MovieCard = ({ movie }) => {
  const isPosterValid = movie.Poster && movie.Poster !== "N/A";
  const badgeClass = `movie-badge ${movie.Type ? movie.Type.toLowerCase() : "movie"}`;

  return (
    <div className="movie-card">
      <div className="movie-poster-wrapper">
        <span className={badgeClass}>{movie.Type || "movie"}</span>
        {isPosterValid ? (
          <img src={movie.Poster} alt={movie.Title} loading="lazy" />
        ) : (
          <div className="movie-poster-fallback">
            <span>🎬</span>
            <p>Poster Not Available</p>
          </div>
        )}
      </div>

      <div className="movie-info">
        <h3 title={movie.Title}>{movie.Title}</h3>
        <div className="movie-meta-bottom">
          <span className="movie-year">{movie.Year}</span>
          <span className="movie-type-label">{movie.Type}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;