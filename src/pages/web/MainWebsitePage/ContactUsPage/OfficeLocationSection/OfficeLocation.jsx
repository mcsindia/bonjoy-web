import React from "react";
import { Row, Col, Button } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";  // Import FontAwesome icons

export const OfficeLocation = () => {
    return (
        <div className="web-content-wrapper">
            <div className="office-location">
                <Row>
                    {/* Office Address Section */}
                    <Col xs={12} md={6} className="address-section">
                        <h3>Our Office Location</h3>
                        <p>Visit us for direct support or inquiries:</p>
                        <div>
                            <p>
                                <strong>Office Address:</strong>
                                <br />
                                123 RideShare Avenue,
                                <br />
                                Downtown City, 10101
                            </p>
                        </div>
                        <p>
                            <strong>Connect With Us</strong>
                            <br />
                            Follow us on social media:
                        </p>
                        <div className="social-icons">
                            <Button
                                variant="link"
                                href="https://www.facebook.com"
                                target="_blank"
                                className="social-icon"
                            >
                                <FaFacebook size={20} />
                            </Button>
                            <Button
                                variant="link"
                                href="https://www.twitter.com"
                                target="_blank"
                                className="social-icon"
                            >
                                <FaTwitter size={20} />
                            </Button>
                            <Button
                                variant="link"
                                href="https://www.instagram.com"
                                target="_blank"
                                className="social-icon"
                            >
                                <FaInstagram size={20} />
                            </Button>
                            <Button
                                variant="link"
                                href="https://www.linkedin.com"
                                target="_blank"
                                className="social-icon"
                            >
                                <FaLinkedin size={20} />
                            </Button>
                        </div>
                    </Col>

                    {/* Google Map Section */}
                    <Col xs={12} md={6} className="map-section">
                        {/* Embed Google Map */}
                        <iframe
                            title="Google Map Location"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: '8px' }}
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.2870855854846!2d144.95373631531695!3d-37.81720967975115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d6eb3508bdb%3A0x5045675218ce680!2sRideshare%20HQ!5e0!3m2!1sen!2sus!4v1632104716873!5m2!1sen!2sus"
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </Col>
                </Row>
            </div>
        </div>
    );
};
