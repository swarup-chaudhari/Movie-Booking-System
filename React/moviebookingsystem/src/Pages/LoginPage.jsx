import React from "react";
import { Button, Card, Form } from "react-bootstrap";
import "../CSS/LoginPage.css";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
    const navigate=useNavigate();
  return (
    <>
      <div className="login-page">
        <Card className="login-card border-0 shadow-lg">
          <Card.Body className="p-5">
            <h2 className="text-center fw-bold mb-2">Welcome Back 👋 </h2>
            <p className="text-center mb-4 text-muted">
              Login to continue your journey
            </p>

            <Form className="mt-4">
              <Form.Group className="mb-4">
                <Form.Label>Username : </Form.Label>
                <Form.Control
                  className="custom-input"
                  type="text"
                  placeholder="Enter Username"
                />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Label>Password : </Form.Label>
                <Form.Control
                    className="custom-input"
                    type="password"
                    placeholder="Enter Password"
                />

              </Form.Group>
              <div className="mt-4 d-flex justify-content-center align-items-center">
                <Button
                onClick={()=>navigate("/")}
                variant="primary"
                className="login-btn w-100"
                >Login</Button>

              </div>
              <p className="mt-3 text-muted text-center">
                Don't have an account? 
                 <span className="text-primary fw-semibold">
                    Register

                </span>

              </p>
            </Form>
          </Card.Body>
        </Card>
      </div>
    </>
  );
};

export default LoginPage;
