import React from "react";
import { Badge, Button, Card } from "react-bootstrap";
import { concerts } from "../Data/concertData";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const ConcertBooking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const selectedSeat = location.state?.selectedSeat || [];
  const totalAmount = location.state?.totalAmount || 0;

  const concert = concerts.find((c) => c.id === Number(id));

  if (!concert) {
    return (
      <div className="container mt-5 text-center">
        <h3>Concert not found</h3>
        <p>Concert ID: {id}</p>
      </div>
    );
  }

  const handleBooking = async () => {
    try {
      if (selectedSeat.length === 0) {
        alert("Please select at least one seat");
        return;
      }

      for (const seat of selectedSeat) {
        const booking = {
          username: "Swarup",
          bookingtime: new Date().toISOString(),
          concert: {
            id: concert.id, // use current concert id
          },
          seat: {
            id: seat.id,
          },
        };

        console.log("Sending Booking:", booking);

        const response = await fetch("http://localhost:8080/bookings", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(booking),
        });

        if (!response.ok) {
          const error = await response.text();
          throw new Error(error);
        }
      }

      alert("Booking Confirmed Successfully!");
      navigate("/booking-success");
    } catch (error) {
      console.error("Booking Error:", error);
      alert("Booking Failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <Card className="border-0 rounded-4 shadow-lg overflow-hidden">
            <div className="bg-dark text-white text-center py-4">
              <h2 className="fw-bold mb-2">🎟 Booking Summary</h2>
              <p className="mb-0 text-light">
                Review your booking before confirmation
              </p>
            </div>

            <Card.Body className="p-4">
              <h4 className="mb-3">{concert.name}</h4>

              <div className="mb-4">
                <h6 className="text-muted text-uppercase mb-2">
                  Selected Seats
                </h6>

                <div className="d-flex flex-wrap gap-2">
                  {selectedSeat.length > 0 ? (
                    selectedSeat.map((seat) => (
                      <Badge
                        bg="primary"
                        key={seat.id}
                        className="px-3 py-2 fs-6"
                      >
                        {seat.seat_number}
                      </Badge>
                    ))
                  ) : (
                    <span>No seats selected</span>
                  )}
                </div>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-3">
                <span className="fw-bold">Total Tickets:</span>
                <span>{selectedSeat.length}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="fw-bold">Price Per Ticket:</span>
                <span>₹{concert.price}</span>
              </div>

              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold">Total Amount:</span>
                <span>₹{totalAmount}</span>
              </div>

              <div className="d-grid">
                <Button
                  variant="success"
                  size="lg"
                  className="fw-bold rounded-4"
                  onClick={handleBooking}
                >
                  Confirm Booking
                </Button>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ConcertBooking;
