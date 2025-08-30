import React from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import overview_img from '../../../../../assets/images/overview-img.jpg';

export const OverviewPage = () => {
  return (
    <div className="web-content-wrapper">
    <div className="overview-section">
      <Container>
        <Row className="align-items-center">
          {/* Image Column */}
          <Col md={6} className="image-column">
            <img
              src={overview_img}
              alt="Overview"
              className="overview-image"
            />
          </Col>

          {/* Description Column */}
          <Col md={6} className="text-column">
            <h2 className="section-title">HIGHLIGHTS</h2>
            <p className="overview-description">
              Our ride-sharing app connects riders with experienced two-wheeler drivers, offering a quick, affordable, and eco-friendly transportation solution. With a focus on convenience and safety, users can easily book rides through the app, reducing commute times and minimizing traffic-related stress. Whether you're looking for a solo ride or a shared option to cut costs, our platform provides flexible choices to suit every need. Enjoy seamless payments, reliable service, and a commitment to sustainability with each ride.
            </p>
          </Col>
        </Row>
      </Container>
    </div>
    </div>
  );
};
