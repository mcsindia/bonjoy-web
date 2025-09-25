import React, { useState, useRef } from 'react';
import { Form, Button, Alert, Modal } from 'react-bootstrap';
import axios from 'axios';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const DriverHeroSection = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showOtpModal, setShowOtpModal] = useState(false);
    const [otpDigits, setOtpDigits] = useState(["", "", "", ""]); // 4 digits
  const otpRefs = [useRef(), useRef(), useRef(), useRef()];

  // Send OTP
  const loginDriver = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const response = await axios.post(
        `${API_BASE_URL}/loginDriver`,
        { mobile: phone },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.data.success) {
        setShowOtpModal(true); 
        setSuccess('OTP sent to your phone!');
      } else {
        setError(response.data.message || 'Failed to send OTP');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Server error');
    }
  };

  const userIp = "192.168.890.234";

   const verifyOtp = async () => {
    setError('');
    setSuccess('');

    // join 4 digits
    const enteredOtp = otpDigits.join("");

    try {
      const response = await axios.post(
        `${API_BASE_URL}/verifyOtpAndLoginDriver`,
        { mobile: phone, otp: enteredOtp, ip_address: userIp },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.data.success) {
        setShowOtpModal(false);
        localStorage.setItem('driverToken', response.data.token);

        setSuccess(
          <>
            🎉 You are registered successfully! <br />
            Now you can upload your documents in our{" "}
            <a
              href="https://play.google.com/store/apps/details?id=com.yourapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Driver App
            </a>
          </>
        );
      } else {
        setError(response.data.message || 'OTP verification failed');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Server error');
    }
  };

  // Handle digit change
  const handleOtpChange = (value, index) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otpDigits];
      newOtp[index] = value;
      setOtpDigits(newOtp);

      if (value && index < 3) {
        otpRefs[index + 1].current.focus(); // move to next input
      }
    }
  };

  return (
    <div className="driver-hero-section">
      <div className="web-content-wrapper">
        <div className="signup-form-container">
          <div className="signup-form">
            <h2>Welcome to Bonjoy!</h2>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={loginDriver}>
              <Form.Group className="signup-form-group">
                <Form.Label className="signup-form-label">Full Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="signup-form-group">
                <Form.Label className="signup-form-label">Phone Number</Form.Label>
                <Form.Control
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="signup-form-group">
                <Form.Label className="signup-form-label">City</Form.Label>
                <Form.Select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select your city
                  </option>
                  <option value="Ajmer">Ajmer</option>
                  <option value="Kota">Kota</option>
                  <option value="Jaipur">Jaipur</option>
                </Form.Select>
              </Form.Group>

              <Button type="submit" className="signup-form-button">
                Sign Up / Login
              </Button>
            </Form>
          </div>
        </div>
      </div>

      {/* OTP Modal */}
        <Modal show={showOtpModal} onHide={() => setShowOtpModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Enter OTP</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <div className="d-flex justify-content-center mb-3">
            {otpDigits.map((digit, index) => (
              <Form.Control
                key={index}
                type="text"
                maxLength={1}
                value={digit}
                ref={otpRefs[index]}
                onChange={(e) => handleOtpChange(e.target.value, index)}
                className="text-center mx-1 border border-dark rounded"
                 style={{ width: "40px" }}
              />
            ))}
          </div>

          <Button className="signup-form-button mt-3 w-100" onClick={verifyOtp}>
            Verify OTP
          </Button>
        </Modal.Body>
      </Modal>
    </div>
  );
};
