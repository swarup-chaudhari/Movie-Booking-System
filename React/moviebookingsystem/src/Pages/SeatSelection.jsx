import React, { useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

const SeatSelection = () => {
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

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

  const toggleSeat = (seats) => {
    if (selectedSeats.includes(seats)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seats));
    } else {
      setSelectedSeats([...selectedSeats, seats]);
    }
  };

  return (
    <>
      <div className="container py-5">
        <Card className="shadow-lg border-0 rounded-4 p-4 ">
          <h2 className="text-center mb-4">🎟 Select Your Seats </h2>

          <div
            className="bg-dark text-white text-center p-2 rounded-pill mb-5"
            style={{ width: "70%", margin: "auto" }}
          >
            SCREEN
          </div>
          <div
            className="d-grid gap-3 justify-content-center"
            style={{ 
              gridTemplateColumns: "repeat(5,80px)" 
              }}
          >
            {seats.map((seat) => (
              <Button
                key={seat.id}
                variant={
                  seat.status === "Not Available"
                    ? "danger"
                    : selectedSeats.includes(seat)
                      ? "success"
                      : "outline-secondary"
                }
                disabled={seat.status === "Not Available"}
                onClick={() => toggleSeat(seat)}
              >
                {seat.seat_number}
              </Button>
            ))}
          </div>

          <Card className="mt-5 border-0 bg-light">
            <Card.Body>
              <h5 className="fw-bold">
              Booking Summary
              </h5>
              <p>
                <strong>Selected Seats : </strong>
                {selectedSeats.length > 0
                  ? selectedSeats.map((seat) => seat.seat_number).join(",")
                  : "No Seat Selected"}
              </p>

              <p>
                <strong>Total Tickets : </strong>
                {selectedSeats.length}
              </p>

              <h4>Total Amount : ₹{selectedSeats.length * 250}</h4>

              <Button onClick={()=>navigate(`/booking-summary`,{
                state:{
                  selectedSeats,
                  totalAmount:selectedSeats.length*250
                }
              })} variant="success" disabled={selectedSeats.length === 0}>
                Proceed To Booking
              </Button>
            </Card.Body>
          </Card>
        </Card>
      </div>
    </>
  );
};

export default SeatSelection;
