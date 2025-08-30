import React from 'react';
import { FaFileAlt, FaIdCard, FaImage, FaMotorcycle, FaUniversity } from 'react-icons/fa';
import { Container, Row, Col, Card } from 'react-bootstrap';

export const DriverDocumentSection = () => {
  const sections = [
    {
      icon: <FaImage />,
      title: 'Driver Documents',
      documents: [
        'Passpoart size Photograph',
        'Aadhaar Card (Front)',
        'Aadhaar Card (Back)',
        'PAN Card (Front)',
        'PAN Card (Back)',
      ],
    },
    {
      icon: <FaMotorcycle />,
      title: 'Vehicle Documents',
      documents: [
        'RC Certificate',
        'Vehicle Front Photo',
        'Vehicle Back Photo',
        'Vehicle Left Side Photo',
        'Vehicle Right Side Photo',
        'Meter Photo',
      ],
    },
    {
      icon: <FaUniversity />,
      title: 'Bank Documents',
      documents: [
        'Passbook or Cancelled Cheque',
        'Bank Account Number',
        'IFSC Code',
        'Branch Name',
      ],
    },
  ];

  return (
    <div className="web-document-section">
      <div className="web-content-wrapper">
        <div className="web-section-title">
          <h2>MANDATORY DOCUMENTS</h2>
        </div>
        <Container>
          <Row className="g-4">
            {sections.map((section, index) => (
              <Col md={6} lg={4} sm={12} key={index} className="d-flex">
                <Card className="text-center web-card-custom w-100">
                  <Card.Body>
                    <div className="web-icon mb-2">{section.icon}</div>
                    <Card.Title>{section.title}</Card.Title>
                    <ul className="list-unstyled text-start mt-3">
                      {section.documents.map((doc, idx) => (
                        <li key={idx}>
                          <FaFileAlt className="me-2 web-list-icon" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </div>
  );
};
