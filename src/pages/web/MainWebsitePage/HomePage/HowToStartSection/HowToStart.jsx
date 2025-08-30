import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaUserPlus, FaHandHoldingHeart, FaMotorcycle, FaStar } from 'react-icons/fa';

export const HowToStart = () => {
    const steps = [
        { id: 1, title: 'Sign Up', description: 'Create your account in seconds and get started on your ride-sharing journey.', icon: <FaUserPlus size={40} /> },
        { id: 2, title: 'Book or Offer a Ride', description: 'Choose to book a ride or offer one—whatever suits your needs.', icon: <FaHandHoldingHeart size={40} /> },
        { id: 3, title: 'Ride and Enjoy', description: 'Hop on, relax, and enjoy a smooth, fast, and affordable ride.', icon: <FaMotorcycle size={40} /> },
        { id: 4, title: 'Rate and Review', description: 'Share your experience and help us improve with a quick rating and review.', icon: <FaStar size={40} /> },
      ];
    
      return (
        <div className="web-content-wrapper">
        <Container className="web-container">
            <div className='web-section-title'>
                <h2>HOW TO START</h2>
            </div>
          <Row>
            {steps.map((step) => (
              <Col md={3} sm={6} key={step.id} className="mb-4">
                <Card className="h-100 web-card-custom">
                  <Card.Body>
                    <div className="mb-3 web-icon">{step.icon}</div>
                    <Card.Title>{step.id}. {step.title}</Card.Title>
                    <Card.Text>{step.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
        </div>
  )
}
