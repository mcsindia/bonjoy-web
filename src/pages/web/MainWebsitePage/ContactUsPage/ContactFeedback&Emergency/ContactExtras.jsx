import React, { useState } from "react";
import { Form, Button, Row, Col, Alert } from "react-bootstrap";
import { FaStar } from "react-icons/fa";

export const ContactExtras = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const maxWords = 50;

  const handleRating = (rate) => {
    setRating(rate);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validate mobile number: only digits and exactly 10 characters
    if (!/^\d{10}$/.test(mobile)) {
      newErrors.mobile = "Mobile number must be exactly 10 digits and contain only numbers.";
    }

    // Validate message word limit
    const wordCount = message.trim().split(/\s+/).length;
    if (wordCount > maxWords) {
      newErrors.message = `Feedback should not exceed ${maxWords} words. Currently: ${wordCount}`;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form Submitted:", { rating, mobile, message });
      // Clear form if needed
    }
  };

  return (
    <div className="container-feedback-emergency">
      <div className="web-content-wrapper">
        <div className="contact-extras">
          <Row>
            {/* Feedback Section */}
            <Col md={6} className="feedback-section">
              <h3>Share Your Feedback</h3>
              <p>We value your thoughts and suggestions!</p>
              <Form onSubmit={handleSubmit}>
                {/* Star Rating */}
                <div className="star-rating mb-3">
                  {[...Array(5)].map((_, index) => {
                    const currentRating = index + 1;
                    return (
                      <FaStar
                        key={index}
                        className="star"
                        color={currentRating <= (hover || rating) ? "#FFC107" : "#ccc"}
                        onMouseEnter={() => setHover(currentRating)}
                        onMouseLeave={() => setHover(0)}
                        onClick={() => handleRating(currentRating)}
                        style={{ cursor: "pointer", fontSize: "1.5rem", marginRight: "5px" }}
                      />
                    );
                  })}
                </div>

                {/* Mobile Number */}
                <Form.Group controlId="feedbackMobile" className="mb-3">
                  <Form.Label>Mobile Number</Form.Label>
                  <Form.Control
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))} // Allow only digits
                    maxLength={10}
                    placeholder="Enter your mobile number"
                    isInvalid={!!errors.mobile}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.mobile}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Feedback Message */}
                <Form.Group controlId="feedbackMessage" className="mb-3">
                  <Form.Label>Write your feedback</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your thoughts..."
                    isInvalid={!!errors.message}
                  />
                  <Form.Text muted>
                    {message.trim().split(/\s+/).length}/{maxWords} words
                  </Form.Text>
                  <Form.Control.Feedback type="invalid">
                    {errors.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button className="btn-submit" type="submit">
                  Submit Feedback
                </Button>
              </Form>
            </Col>

            {/* Emergency Contact Section */}
            <Col md={6} className="emergency-contact-section">
              <h3>Emergency Contact</h3>
              <p>If you face any safety-related issues during rides, please contact us immediately.</p>
              <div>
                <p>
                  <strong>Helpline Number:</strong> <a href="tel:+18001234567">1800-123-4567</a>
                </p>
                <p>
                  <strong>Safety Email:</strong>{" "}
                  <a href="mailto:safety@ridesharingapp.com">safety@ridesharingapp.com</a>
                </p>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};
