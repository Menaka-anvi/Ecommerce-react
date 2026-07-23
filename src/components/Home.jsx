import React from "react";
import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container className="my-5">
      <div className="text-center p-5 bg-light rounded">
        <h1 className="display-4">
          Welcome to Our Ecommerce Store
        </h1>

        <p className="lead">
          Find the best products at the best prices.
        </p>

        <p>
          Explore our collection of quality products
          and add your favorites to your shopping cart.
        </p>

        <Button
          as={Link}
          to="/products"
          variant="primary"
          size="lg"
        >
          Shop Now
        </Button>
      </div>
    </Container>
  );
}