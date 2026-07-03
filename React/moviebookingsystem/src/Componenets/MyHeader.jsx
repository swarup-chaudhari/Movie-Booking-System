import React from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import icon from "../assets/movie-icon.png";
import "../CSS/MyHeader.css";
import { Link, useNavigate } from "react-router-dom";

const MyHeader = () => {
  const navigate=useNavigate();
  return (
    <Navbar
      expand="lg"
      className="py-3 shadow-lg"
      style={{
        background: "linear-gradient(to right, #141E30, #243B55)",
      }}
      variant="dark"
    >
      <Container>
        {/* Logo */}
        <Navbar.Brand href="/">
          <img
            src={icon}
            alt="MovieX"
            width="40"
            height="40"
            className="me-2"
          />
          <span
            className="fw-bold"
            style={{
              color: "#FFD700",
              fontSize: "1.8rem",
              letterSpacing: "1px",
            }}
          >
            MovieX
          </span>
        </Navbar.Brand>

        {/* Mobile Toggle */}
        <Navbar.Toggle aria-controls="navbar-content" />

        <Navbar.Collapse id="navbar-content">
          {/* Search Bar */}
          <Form className="d-flex mx-auto search-box">
            <Form.Control
              type="search"
              placeholder="Search Movies..."
              aria-label="Search"
            />
          </Form>

          {/* Navigation Links */}
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="/" className="nav-link-custom">
              Movies
            </Nav.Link>

            <Nav.Link href="/upcoming" className="nav-link-custom">
              Upcoming
            </Nav.Link>

            <Nav.Link as={Link} to="/concerts" className="nav-link-custom">
              Concerts
            </Nav.Link>

            <Button
            onClick={()=>navigate(`/loginpage`)}
             variant="warning" className="ms-lg-3 mt-2 mt-lg-0 fw-bold">
              Login
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyHeader;
