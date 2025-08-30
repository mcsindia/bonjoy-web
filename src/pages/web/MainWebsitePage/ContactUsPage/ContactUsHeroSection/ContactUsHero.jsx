import React from 'react';
import { Container, Row, Col} from 'react-bootstrap';

export const ContactUsHero = () => {
  return (
    <div className="contact-us-hero">
      <Container>
        <Row className="text-center text-white">
          <Col md={12}>
            <h1>Let’s Connect</h1>
            <p>Your feedback, inquiries, and concerns matter to us. Reach out and we’ll assist you promptly.</p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
