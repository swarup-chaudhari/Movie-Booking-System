import React, { useEffect, useState } from "react";
import { Button, Card, Spinner } from "react-bootstrap";
import "../CSS/MovieCards.css";
import { useNavigate } from "react-router-dom";

const MovieCard = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <Spinner animation="border" variant="danger" />
      </div>
    );
  }

  return (
    <section className="movie-section">
      <div className="container">
        <h2 className="section-title">🎬 Recommended Movies</h2>

        <div className="row g-4">
          {movies.map((m) => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={m.id}>
              <Card className="movie-card">
                <div className="poster-container">
                  <Card.Img
                    src={m.poster_url}
                    alt={m.title}
                    className="movie-poster"
                  />

                  <span className="rating-badge">⭐ {m.rating || "8.5"}</span>
                </div>

                <Card.Body className="movie-body">
                  <div className="movie-content">
                    <h5 className="movie-title">{m.title}</h5>

                    <p className="movie-genre">
                      {m.genre?.split(",").slice(0, 2).join(" • ")}
                    </p>

                    <p className="movie-meta">
                      {m.language} • {m.duration}
                    </p>
                  </div>

                  <Button
                    onClick={() => navigate(`/movies/${m.id}`)}
                    className="book-btn"
                  >
                    View More Details
                  </Button>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieCard;
