import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import hero_img from '../../../../../assets/images/scooter-img.png';

export const HeroSection = () => {
  return (
    <div className="hero-section">
      <div className="web-content-wrapper">
        <Container>
          <Row className="align-items-center justify-content-center text-center text-md-start">
            {/* Text Content */}
            <Col lg={6} md={6} sm={12} className="mb-4 mb-md-0">
              <h1 className="hero-heading">
                Your Journey, Your Way: Anytime, Anywhere
              </h1>
              <p className="hero-subtext">
                Discover safe, reliable, and affordable rides at your fingertips.
              </p>
            </Col>

            {/* Image Content */}
            <Col lg={6} md={6} sm={12} className="text-center">
              <img 
                src={hero_img} 
                alt="Ride Sharing Illustration" 
                className="hero-img"
              />
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};
