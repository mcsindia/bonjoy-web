import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export const AboutUsHero = () => {
  return (
    <div
      className="about-us-hero" >
      <Container className='web-content wrapper'>
        <Row className="text-center text-white">
          <Col md={12}>
            <h1>Our Story</h1>
            <p>
              Discover who we are, what we do, and the values that drive us. We are dedicated to making a positive impact.
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
