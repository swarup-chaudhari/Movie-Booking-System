import React from "react";
import { Button, Card, Badge } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

const BookingSummary = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedSeats = location.state?.selectedSeats || [];
  const totalAmount = location.state?.totalAmount || 0;

  const handleBooking = async () => {
    try {
      if (selectedSeats.length === 0) {
        alert("Please select at least one seat");
        return;
      }

      for (const seat of selectedSeats) {
        const booking = {
          username: "Swarup",
          bookingTime: new Date().toISOString(),
          movie: {
            id: seat.movie.id,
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
          const errorText = await response.text();
          console.error("Backend Error:", errorText);
          throw new Error(errorText);
        }

        const result = await response.text();
        console.log("Booking Saved:", result);
      }

      alert("Booking Confirmed Successfully!");
      navigate("/booking-success");
    } catch (error) {
      console.error("Booking Error:", error);
      alert("Booking Failed. Check console for details.");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="bg-dark text-white text-center py-4">
              <h2 className="fw-bold mb-1">🎟 Booking Summary</h2>
              <p className="mb-0 text-light">
                Review your booking before confirmation
              </p>
            </div>

            <Card.Body className="p-4">
              <div className="mb-4">
                <h6 className="text-muted text-uppercase mb-2">
                  Selected Seats
                </h6>

                <div className="d-flex flex-wrap gap-2">
                  {selectedSeats.length > 0 ? (
                    selectedSeats.map((seat) => (
                      <Badge
                        bg="primary"
                        key={seat.id}
                        className="px-3 py-2 fs-6"
                      >
                        {seat.seat_number}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-muted">No Seats Selected</span>
                  )}
                </div>
              </div>

              <hr />

              <div className="mb-4">
                <div className="d-flex justify-content-between mb-3">
                  <span className="fw-semibold">Total Tickets</span>
                  <span>{selectedSeats.length}</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="fw-semibold">Price Per Ticket</span>
                  <span>₹250</span>
                </div>

                <div className="d-flex justify-content-between">
                  <span className="fw-semibold">Booking Fee</span>
                  <span>₹0</span>
                </div>
              </div>

              <hr />

              <div className="bg-light rounded-3 p-3 mb-4">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0 fw-bold">Total Amount</h5>

                  <h4 className="mb-0 text-success fw-bold">₹{totalAmount}</h4>
                </div>
              </div>

              <div className="d-grid">
                <Button
                  variant="success"
                  size="lg"
                  className="fw-bold rounded-3"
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

export default BookingSummary;
