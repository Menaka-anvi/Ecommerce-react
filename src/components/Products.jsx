import React from 'react'
import {Container, Row, Col} from 'react-bootstrap'
import ProductCard from './ProductCard'

export default function Products({addToCart}) {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    },
    {
      id: 2,
      name: "Mobile Phone",
      price: 20000,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 5000,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
  ];

  return (
    <Container className="my-4">
      <h1 className="text-center mb-4">Products</h1>

      <Row>
        {products.map((product) => (
          <Col 
          md={3} 
          sm={6} 
          xs={12} 
          className="mb-4"
          key={product.id}>
            <ProductCard product={product} addToCart={addToCart}/>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
