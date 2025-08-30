import React from 'react';
import { FaEnvelope, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Container, Row, Col } from "react-bootstrap";
import logo_img from '../../../assets/images/logo-img.png'

export const Footer = () => {
  return (
    <footer className="web-footer">
      <div className="web-content-wrapper">
        <Container>
          <Row className="web-footer-row mb-4">
            {/* Left Column */}
            <Col xs={12} md={3} className="web-footer-left-col">
              <img
                src={logo_img}
                alt="bonjoy-logo"
                className="footer-logo-img"
              />
            </Col>

            {/* Right Columns */}
            <Col xs={12} md={9}>
              <Row className="web-footer-right-cols">
                <Col xs={6} md={3} className="web-footer-col">
                  <h5 className="web-footer-heading">About Us</h5>
                  <ul className="list-unstyled">
                    <li><a href="/company-info" className="web-footer-link">Company Info</a></li>
                    <li><a href="/careers" className="web-footer-link">Careers</a></li>
                    <li><a href="/contact" className="web-footer-link">Contact Us</a></li>
                  </ul>
                </Col>
                <Col xs={6} md={3} className="web-footer-col">
                  <h5 className="web-footer-heading">Services</h5>
                  <ul className="list-unstyled">
                    <li><a href="/rides" className="web-footer-link">Rides</a></li>
                    <li><a href="/driver" className="web-footer-link">Driver Signup</a></li>
                    <li><a href="/corporate" className="web-footer-link">Corporate</a></li>
                  </ul>
                </Col>
                <Col xs={6} md={3} className="web-footer-col">
                  <h5 className="web-footer-heading">Support</h5>
                  <ul className="list-unstyled">
                    <li><a href="/help-center" className="web-footer-link">Help Center</a></li>
                    <li><a href="/privacy-policy" className="web-footer-link">Privacy Policy</a></li>
                    <li><a href="/terms-condition" className="web-footer-link">Terms & Conditions</a></li>
                  </ul>
                </Col>
                <Col xs={12} md={3} className="web-footer-col text-center">
                  <h5 className="web-footer-heading">Follow Us</h5>
                  <div className="d-flex flex-wrap justify-content-center gap-2">
                    <FaFacebook size={20} className="web-footer-social-icon" />
                    <FaInstagram size={20} className="web-footer-social-icon" />
                    <FaTwitter size={20} className="web-footer-social-icon" />
                    <FaEnvelope size={20} className="web-footer-social-icon" />
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>

        {/* Horizontal Line and Copyright */}
        <hr className="web-footer-line" />
        <Container className="text-center py-3">
          <p className="web-footer-copyright">&copy; 2025 Bonjoy App. Designed and Developed by Maverick Console Services Pvt. Ltd.</p>
        </Container>
      </div>
    </footer>
  );
};
