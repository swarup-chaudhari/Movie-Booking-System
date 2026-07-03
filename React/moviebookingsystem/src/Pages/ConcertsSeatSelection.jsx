import React, { useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import { concerts } from "../Data/concertData";

const ConcertsSeatSelection = () => {
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState([]);

  const location = useLocation();

  const { id } = useParams();

  const concert = concerts.find((c) => c.id === Number(id));

  console.log(concert.price); // 1999
  console.log(concerts);

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/seat")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setSeats(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const toggleSeat = (seat) => {
    if (selectedSeat.some((s) => s.id === seat.id)) {
      setSelectedSeat(selectedSeat.filter((s) => s.id !== seat.id));
    } else {
      setSelectedSeat([...selectedSeat, seat]);
    }
  };
  return (
    <>
      <div className="container py-5">
        <Card className="shadow-lg border-0 p-4 rounded-4">
          <h2 className="text-center mb-4 fw-bold display-6 ">
            🎟 Select Your Seats
          </h2>
          <div
            className="bg-dark text-white text-center rounded-pill p-2 mb-5"
            style={{ width: "70%", margin: "auto" }}
          >
            STAGE
          </div>
          <div
            className="d-grid gap-3 justify-content-center"
            style={{ gridTemplateColumns: "repeat(5,80px)" }}
          >
            {seats.map((s) => (
              <Button
                key={s.id}
                variant={
                  s.status === "Not Available"
                    ? "danger"
                    : selectedSeat.some((seat) => seat.id === s.id)
                      ? "success"
                      : "outline-secondary"
                }
                disabled={s.status === "Not Available"}
                onClick={() => toggleSeat(s)}
              >
                {s.seat_number}
              </Button>
            ))}
          </div>
          <Card className="mt-5 border-0 bg-light">
            <Card.Body>
              <h5 className="fw-bold">Booking Summary</h5>
              <p>
                <strong>Selected Seats : </strong>
                {selectedSeat.length > 0
                  ? selectedSeat.map((seat) => seat.seat_number).join(",")
                  : "No Seat Selected"}
              </p>
              <p>
                Total Seats :<strong>{selectedSeat.length}</strong>
              </p>

              <h4>Total Amount : ₹{selectedSeat.length * concert.price}</h4>
              <Button
                onClick={() => {
                  navigate(`/concert-booking/${concert.id}`, {
                    state: {
                      selectedSeat,
                      totalAmount: selectedSeat.length * concert.price,
                    },
                  });
                }}
                variant="success"
                disabled={selectedSeat.length === 0}
              >
                Proceed To Booking
              </Button>
            </Card.Body>
          </Card>
        </Card>
      </div>
    </>
  );
};

export default ConcertsSeatSelection;
