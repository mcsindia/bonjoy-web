import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaRupeeSign, FaClock, FaCity, FaRoute, FaHandshake, FaGift } from 'react-icons/fa';

export const DriverEarningPage = () => { 
  const cards = [
    { icon: <FaRupeeSign />, title: 'High Earnings', description: 'Earn more with each ride and enjoy higher payouts than other apps.' },
    { icon: <FaClock />, title: 'Flexible Hours', description: 'Work when it suits you. Set your own schedule and drive at your convenience.' },
    { icon: <FaCity />, title: 'Expanding Cities', description: 'Grow with us as we expand into more cities, creating opportunities closer to you.' },
    { icon: <FaRoute />, title: 'Easy Bookings', description: 'Our smart technology ensures efficient ride assignments, even when you are heading home.' },
    { icon: <FaHandshake />, title: 'Growing Trust', description: 'Join our growing community of drivers who rely on us for safe and reliable income every day.' },
    { icon: <FaGift />, title: 'Driver-Focused Benefits', description: 'Enjoy perks like bonuses, fuel discounts, and exclusive offers designed for our driver partners.' },
  ];

  return (
    <div className="web-content-wrapper">
      <Container className="web-earning-page-container">
        <h2 className='web-section-title'>WHY CHOOSE US?</h2>
        <Row className="g-4 justify-content-center">
          {cards.map((card, index) => (
            <Col xl={4} lg={4} md={6} sm={12} key={index}>
              <Card className="web-card-custom h-100">
                <Card.Body>
                  <div className="web-icon">{card.icon}</div>
                  <Card.Title>{card.title}</Card.Title>
                  <Card.Text>{card.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};
