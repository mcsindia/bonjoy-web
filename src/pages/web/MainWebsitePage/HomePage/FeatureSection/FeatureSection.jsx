import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaBolt, FaCreditCard, FaExchangeAlt, FaLeaf } from 'react-icons/fa';

export const FeatureSection = () => {
    const features = [
        { id: 1, title: 'Cost-Effective Rides', description: 'Enjoy affordable and budget-friendly rides without compromising on quality.', icon: <FaCreditCard size={40} /> },
        { id: 2, title: 'Eco-Friendly', description: 'Reduce your carbon footprint with sustainable, green ride options.', icon: <FaLeaf size={40} /> },
        { id: 3, title: 'Quick and Convenient', description: 'Navigate through traffic with ease and reach your destination faster.', icon: <FaBolt size={40} /> },
        { id: 4, title: 'Flexible Options', description: 'Choose from a variety of ride options that suit your needs and schedule.', icon: <FaExchangeAlt size={40} /> },
      ];
    
      return (
        <div className="web-content-wrapper">
        <Container className="mt-5">
            <div className='web-section-title'>
                <h2>WHAT WE OFFER</h2>
            </div>
          <Row>
            {features.map((features) => (
              <Col md={3} sm={6} key={features.id} className="mb-4">
                <Card className="h-100  web-card-custom">
                  <Card.Body>
                    <div className="mb-3 web-icon">{features.icon}</div>
                    <Card.Title>{features.id}. {features.title}</Card.Title>
                    <Card.Text>{features.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
        </div>
      );
}
