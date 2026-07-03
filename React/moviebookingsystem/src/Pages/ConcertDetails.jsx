import React from "react";
import "../CSS/ConcertDetails.css";
import { Button, Card } from "react-bootstrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const ConcertDetails = () => {
  const location = useLocation();

  const navigate = useNavigate();

  const concert = location.state?.concert;
  const { id } = useParams();

  console.log("Full Location:", location);
  console.log("Location State:", location.state);

  if (!concert) {
    return (
      <h2 className="text-center fw-bolder display-5 mt-3 ">
        Concert Not Found{" "}
      </h2>
    );
  }

  return (
    <>
      <div className="cd-details-page">
        <div className="container py-5">
          <Card className="cd-details-card border-0 shadow-lg">
            <div className="row g-0">
              <div className="col-lg-4">
                <img
                  src={concert.poster_url}
                  alt={concert.name}
                  className="concert-poster-details"
                />
              </div>
              <div className="col-lg-8">
                <Card.Body className="p-5">
                  <h1 className="cd-heading">{concert.name}</h1>
                  <div className="row g-3 mb-5">
                    <div className="col-md-4">
                      <div className="cd-info-box">
                        <small className="text-muted d-block">
                          Language :{" "}
                        </small>
                        <span className="fw-semibold">{concert.language}</span>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="cd-info-box">
                        <small className="text-muted d-block">
                          Duration :{" "}
                        </small>
                        <span className="fw-semibold">{concert.duration}</span>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="cd-info-box">
                        <small className="text-muted d-block">Date : </small>
                        <span className="fw-semibold">{concert.date}</span>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="cd-info-box">
                        <small className="text-muted d-block">
                          Location :{" "}
                        </small>
                        <span className="fw-semibold">{concert.location}</span>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="cd-info-box">
                        <small className="text-muted d-block">Price : </small>
                        <span className="fw-semibold">{concert.price}</span>
                      </div>
                    </div>

                    <div className="mb-5">
                      <h4 className="fw-bolder mb-3">About The Concert </h4>
                      <p className="cd-description-text">{concert.about}</p>
                    </div>

                    <div className="d-flex align-items-center gap-2 mt-2">
                      <Button
                        variant="success"
                        size="lg"
                        className="cd-book-btn"
                        onClick={() => {
                          console.log("Sending concert : ", concert);
                          navigate(`/concerts/${id}/seats`, {
                            state: {
                              concert: concert,
                            },
                          });
                        }}
                      >
                        🎟 Book Tickets
                      </Button>
                      <Button
                        variant="outline-secondary"
                        onClick={() => navigate("/concerts")}
                        size="lg"
                        className="cd-book-btn"
                      >
                        Back To Concerts
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default ConcertDetails;
