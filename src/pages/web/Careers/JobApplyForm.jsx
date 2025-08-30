import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { WebHeader } from '../../../components/web/Header/WebHeader';
import { Footer } from '../../../components/web/Footer/Footer';

export const JobApplyForm = () => {
  const { id } = useParams();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Application submitted successfully!');
  };

  return (
    <>
      <WebHeader />
      <section className="web-content-wrapper">
        <Container className="job-apply-section">
          <div className='web-section-title'>
            <h2>Job Application Form</h2>
          </div>
          <Form onSubmit={handleSubmit} className="job-apply-form">
            <Row>
              {/* Personal Information */}
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your full name" required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email address" required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control type="text" placeholder="Enter your phone number" required />
                </Form.Group>
              </Col>  
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Gender</Form.Label>
                  <Form.Select>
                    <option>Select your gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              {/* Job-Specific Info */}
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Expected Salary</Form.Label>
                  <Form.Control type="text" placeholder="e.g., ₹50,000/month" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Available Start Date</Form.Label>
                  <Form.Control type="date" placeholder="Select availability date" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Preferred Job Location</Form.Label>
                  <Form.Control type="text" placeholder="Enter preferred location(s)" />
                </Form.Group>
              </Col>

              {/* Resume & Documents */}
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Upload Resume</Form.Label>
                  <Form.Control type="file" accept=".pdf" />
                </Form.Group>
              </Col>
              {/* Education */}
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Highest Qualification</Form.Label>
                  <Form.Control type="text" placeholder="e.g., B.Tech in Computer Science" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Year of Passing</Form.Label>
                  <Form.Control type="text" placeholder="e.g., 2022" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Grade/Percentage</Form.Label>
                  <Form.Control type="text" placeholder="e.g., 75% or 8.5 CGPA" />
                </Form.Group>
              </Col>

              {/* Work Experience */}
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Total Experience (Years)</Form.Label>
                  <Form.Control type="text" placeholder="e.g., 2 years" />
                </Form.Group>
              </Col>
              {/* Skills */}
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Skills</Form.Label>
                  <Form.Control type="text" placeholder="e.g., JavaScript, Communication, MS Excel" />
                </Form.Group>
              </Col>

              {/* Declaration */}
              <Col md={12} className="mb-3">
                <Form.Check type="checkbox" label="I certify that all information provided is correct." required />
                <Form.Check type="checkbox" label="I agree to be contacted regarding this application." required />
              </Col>

              {/* Submit */}
              <Col md={12} className="text-center">
                <Button variant="primary" type="submit" className="apply-submit-btn">
                  Submit Application
                </Button>
              </Col>
            </Row>
          </Form>
        </Container>
      </section>
      <Footer />
    </>
  );
};
