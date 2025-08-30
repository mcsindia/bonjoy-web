import React from 'react';
import { Form, Button } from 'react-bootstrap';

export const DriverHeroSection = () => {
  return (

    <div className="driver-hero-section">
      <div className="web-content-wrapper">
        <div className='signup-form-container'>
          <div className="signup-form">
            <h2>Welcome to Bonjoy!</h2>
            <Form>
              <Form.Group className="signup-form-group">
                <Form.Label className='signup-form-label'>Full Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your full name" />
              </Form.Group>

              <Form.Group className="signup-form-group">
                <Form.Label className='signup-form-label'>Phone Number</Form.Label>
                <Form.Control type="tel" placeholder="Enter your phone number" />
              </Form.Group>

              <Form.Group className="signup-form-group">
                <Form.Label className='signup-form-label'>City</Form.Label>
                <Form.Select defaultValue="">
                  <option value="" disabled>Select your city</option>
                  <option value="Ajmer">Ajmer</option>
                  <option value="Kota">Kota</option>
                  <option value="Jaipur">Jaipur</option>
                </Form.Select>
              </Form.Group>

              <Button type="submit" className="w-100">
                Sign Up Now
              </Button>
            </Form>
          </div>
        </div>
      </div>
      </div>
  );
};
