import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaRocket, FaCompass } from 'react-icons/fa';

export const MissionAndVission = () => {
    return (
        <div className='web-content-wrapper'>
            <div className="mission-vision-section">
                <Container>
                    <Row className="text-center">
                        {/* Mission Card */}
                        <Col md={6}>
                            <Card className="h-100 text-center web-card-custom">
                                <Card.Body>
                                    <FaRocket className='mb-3 mission-vision-icon' />
                                    <h2 className="mission-vision-title">Our Mission</h2>
                                    <p className="mission-vision-text">
                                        Our mission is to empower individuals and businesses by providing
                                        innovative solutions that meet their needs. We strive to maintain a
                                        strong commitment to quality, integrity, and customer satisfaction.
                                    </p>
                                    <p className="mission-vision-text">
                                        We aim to build long-lasting relationships with our clients by
                                        delivering exceptional services that create value. By continually
                                        adapting to market trends and technologies, we focus on staying ahead
                                        of the curve and making a significant impact on the communities we
                                        serve.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Vision Card */}
                        <Col md={6}>
                            <Card className="h-100 text-center web-card-custom">
                                <Card.Body>
                                    <FaCompass className='mb-3 mission-vision-icon' />
                                    <h2 className="mission-vision-title">Our Vision</h2>
                                    <p className="mission-vision-text">
                                        Our vision is to become the global leader in innovation and customer
                                        satisfaction. We envision a future where our solutions are integral
                                        to the success of businesses and individuals worldwide.
                                    </p>
                                    <p className="mission-vision-text">
                                        By continuously pushing the boundaries of technology and
                                        sustainability, we aim to inspire and empower the next generation of
                                        entrepreneurs and professionals. We aspire to be recognized as a
                                        catalyst for positive change, fostering a world of opportunities and
                                        progress for all.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    );
};
