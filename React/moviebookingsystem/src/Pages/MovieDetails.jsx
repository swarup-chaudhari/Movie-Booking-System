import React, { useEffect, useState } from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import "../CSS/MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8080/movies/${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="movie-details-page">
      <div className="container py-5">
        <Card className="movie-details-card border-0 shadow-lg">
          <div className="row g-0">
            {/* Poster */}
            <div className="col-lg-4">
              <img
                src={movie.poster_url}
                alt={movie.title}
                className="movie-poster-details"
              />
            </div>

            {/* Details */}
            <div className="col-lg-8">
              <Card.Body className="p-5">
                <h1 className="movie-heading">{movie.title}</h1>

                <div className="row g-3 mb-5">
                  <div className="col-md-4">
                    <div className="info-box">
                      <small className="text-muted d-block">Genre</small>
                      <span className="fw-semibold">{movie.genre}</span>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="info-box">
                      <small className="text-muted d-block">Duration</small>
                      <span className="fw-semibold">{movie.duration}</span>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="info-box">
                      <small className="text-muted d-block">Language</small>
                      <span className="fw-semibold text-capitalize">
                        {movie.language}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-5">
                  <h4 className="fw-bold mb-3">About the Movie</h4>

                  <p className="description-text">{movie.description}</p>
                </div>

                <div className="d-flex justify-content-center-align-items-center gap-4">
                  <Button
                    variant="success"
                    size="lg"
                    onClick={() => navigate(`/movies/${id}/seats`)}
                  >
                    🎟 Book Tickets
                  </Button>

                  <Button
                    variant="outline-secondary"
                    size="lg"
                    className="trailer-btn"
                  >
                    Watch Trailer
                  </Button>
                </div>
              </Card.Body>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MovieDetails;
