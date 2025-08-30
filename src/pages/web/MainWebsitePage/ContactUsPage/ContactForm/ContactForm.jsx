import React, { useState } from 'react';
import { Button, Form, Alert } from 'react-bootstrap';
import contact_us from '../../../../../assets/images/contact-us.jpg';

export const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        message: '',
    });

    const [errors, setErrors] = useState({});
    const maxMessageLength = 200;

    const handleChange = (e) => {
        const { name, value } = e.target;

        // For mobile, remove any non-digit characters
        const newValue =
            name === 'mobile' ? value.replace(/\D/g, '') : value;

        setFormData({
            ...formData,
            [name]: newValue,
        });
    };

    const validate = () => {
        const newErrors = {};

        // Full Name: Should not be empty or just spaces
        if (!formData.name.trim()) {
            newErrors.name = 'Full name is required.';
        }

        // Mobile: Must be exactly 10 digits
        if (!/^\d{10}$/.test(formData.mobile)) {
            newErrors.mobile = 'Mobile number must be exactly 10 digits.';
        }

        // Email: Basic validation
        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Valid email is required.';
        }

        // Message: Max 200 characters
        if (formData.message.length > maxMessageLength) {
            newErrors.message = `Message cannot exceed ${maxMessageLength} characters.`;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            console.log('Form submitted:', formData);
            // Clear form or handle submission
        }
    };

    return (
        <div className='web-content-wrapper'>
            <div className="contact-us">
                <div className="contact-container">
                    <div className="contact-image-wrapper">
                        <img src={contact_us} alt="Office" className="contact-image" />
                    </div>

                    <div className="contact-form">
                        <h2>Contact Us <hr /></h2>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="form-group" controlId="formName">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    isInvalid={!!errors.name}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.name}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Form.Group className="form-group" controlId="formMobile">
                                <Form.Label>Mobile Number</Form.Label>
                                <Form.Control
                                    type="tel"
                                    name="mobile"
                                    placeholder="Enter your mobile number"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    isInvalid={!!errors.mobile}
                                    maxLength={10}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.mobile}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Form.Group className="form-group" controlId="formEmail">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    isInvalid={!!errors.email}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.email}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Form.Group className="form-group" controlId="formMessage">
                                <Form.Label>Message</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    name="message"
                                    placeholder="Write your message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    isInvalid={!!errors.message}
                                    maxLength={maxMessageLength}
                                />
                                <Form.Text muted>
                                    {formData.message.length}/{maxMessageLength} characters
                                </Form.Text>
                                <Form.Control.Feedback type="invalid">
                                    {errors.message}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Button type="submit" className="btn-submit">
                                Submit
                            </Button>
                        </Form>
                    </div>
                </div>
            </div>
        </div>
    );
};
