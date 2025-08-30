import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { careers } from './CareerData';

export const CareersList = () => {
    return (
        <section className='web-content-wrapper'>
            <Container className="careers-list-section">
                <div className='web-section-title'>
                    <h2>Latest Job Openings</h2>
                    <p>Explore exciting career opportunities and apply today.</p>
                </div>
                <Row className='justify-content-center'>
                    {careers.map((career) => (
                        <Col md={4} key={career.id} className="mb-4">
                            <Card className="career-card h-100">
                                <Card.Body>
                                    <Card.Title>{career.title}</Card.Title>
                                    <p><strong>Location:</strong> {career.location}</p>
                                    <p><strong>Positions:</strong> {career.positions}</p>
                                    <p><strong>Experience:</strong> {career.experience}</p>
                                    <p><strong>Job Type:</strong> {career.jobType}</p>
                                    <p><strong>Skills:</strong> {career.skills.join(', ')}</p>
                                    <p><strong>Description:</strong> {career.description.substring(0, 100)}...</p>

                                      <div className="d-flex flex-column gap-2 mt-3">
                                             <Link to={`/career/${career.id}`} className="view-more-less">View More</Link>
                                      
                                            <Link to={`/career/apply/${career.id}`}>
                                                <Button className="apply-button w-100">Apply Now</Button>
                                            </Link>
                                        </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};
