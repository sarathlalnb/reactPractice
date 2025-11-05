import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">My First Project</Navbar.Brand>
          <Nav className="me-auto">
            <Link style={{ textDecoration: "none" }} className="text-light me-4" to={"/"}>
              Home{" "}
            </Link>
            <Link style={{ textDecoration: "none" }} className="text-light me-4" to={"/contact"}>
              Contact
            </Link>
            <Link style={{ textDecoration: "none" }} className="text-light me-4" to={"/About"}>
              About
            </Link>
            <Link style={{ textDecoration: "none" }} className="text-light me-4" to={"/blog"}>
              Blog
            </Link>
            <Link style={{ textDecoration: "none" }} className="text-light me-4" to={"/testimony"}>
              Testimony
            </Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
