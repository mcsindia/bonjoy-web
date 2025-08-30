import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';
import rideshare_ss from '../../../../assets/images/rideshare-app.avif'

export const DriverAppDownload = () => {
  return (
    <div className="web-section-container">
              <div className="web-content-wrapper">
          <Container>
            <Row className="align-items-center">
            <Col md={6}>
                <Image
                  src={rideshare_ss}
                  alt="App Preview"
                  className="web-app-download-img"
                  fluid
                />
              </Col>
              <Col md={6}>
                <h1 className="download-web-section-title">Download Driver App</h1>
                <p className="web-section-description">
                Take rides, track your earnings, get regular updates, and more.
                </p>
                <div className="web-qr-container">
                  <p>Scan QR code to download</p>
                  <Image src="https://placehold.co/150" alt="QR Code" className="web-qr-image" fluid />
                </div>
              </Col>
            </Row>
          </Container>
          </div>
        </div>
  );
};
