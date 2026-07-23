import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

export default function Header({ cartCount}) {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
        <Container>
          <LinkContainer to="/">
            <Navbar.Brand>Ecommerce Layout</Navbar.Brand>
          </LinkContainer>

          <Navbar.Toggle aria-controls="main-navbar" />

          <Navbar.Collapse id="main-navbar">
            <Nav className="me-auto">
              <LinkContainer to="/">
                <Nav.Link>HOME</Nav.Link>
              </LinkContainer>

              <LinkContainer to="/products">
                <Nav.Link>PRODUCTS</Nav.Link>
              </LinkContainer>

              <LinkContainer to="/cart">
                <Nav.Link>CART 🛒 ({cartCount})</Nav.Link>
              </LinkContainer>

              <LinkContainer to="/signup">
                <Nav.Link>SIGNUP</Nav.Link>
              </LinkContainer>

              <LinkContainer to="/login">
                <Nav.Link>LOGIN</Nav.Link>
              </LinkContainer>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}


