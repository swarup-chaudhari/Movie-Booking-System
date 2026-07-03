import React from "react";
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const SuccessPage = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="container p-5">
        <div className="row justify-content-center">
          <Card className="border-1 shadow-lg rounded-4 p-4 text-center">
            <h2 className="mb-3 fw-bold"> ✅ Booking Confirmed</h2>
            <p className="mt-3 text-muted">
              Your movie tickets have been booked successfully.
            </p>
            <div className="mb-3">
              <Button variant="primary" onClick={() => navigate("/")}>
                Back To Home
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default SuccessPage;
