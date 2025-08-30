import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaUserPlus, FaUserEdit, FaMotorcycle, FaUniversity, FaMoneyBillWave, FaCheckCircle } from 'react-icons/fa';

export const DriverHowToStartCard = () => {
  const steps = [
    { id: 1, title: 'Sign Up', description: 'Create an account to get started with us.', icon: <FaUserPlus /> },
    { id: 2, title: 'Update Profile', description: 'Complete your profile with personal details and documents.', icon: <FaUserEdit /> },
    { id: 3, title: 'Upload Vehicle Documents', description: 'Submit vehicle documents like RC, insurance, and photos.', icon: <FaMotorcycle /> },
    { id: 4, title: 'Upload Bank Documents', description: 'Provide your bank details to receive payments.', icon: <FaUniversity /> },
    { id: 5, title: 'Document Verification', description: 'We verify your documents to ensure compliance.', icon: <FaCheckCircle /> },
    { id: 6, title: 'Start Earning', description: 'Once everything is verified, you can begin accepting rides!', icon: <FaMoneyBillWave /> },
  ];

  return (
    <div className="web-content-wrapper">
      <Container className="web-container">
        <div className="web-section-title text-center">
          <h2>HOW TO START</h2>
        </div>
        <Row className="justify-content-center">
          {steps.map((step) => (
            <Col md={4} sm={6} xs={12} key={step.id} className="mb-4 d-flex justify-content-center">
              <Card className="h-100 text-center web-card-custom">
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
  );
};
