import React from 'react';
import { Container } from 'react-bootstrap';
import { WebHeader } from '../../../components/web/Header/WebHeader';
import { Footer } from '../../../components/web/Footer/Footer';

export const PrivacyPolicy = () => {
  return (
    <div>
      {/* Header */}
      <WebHeader />

      {/* Hero Section */}
      <section className="privacy-hero">
        <Container>
          <h1 className="privacy-heading">Privacy Policy</h1>
          <p>Effective Date: March 2025</p>
        </Container>
      </section>

      {/* Privacy Policy Content */}
      <section className='web-content-wrapper'>
      <Container className="privacy-container">
        <section className="privacy-section">
          <p>
            Welcome to Bonjoy App! Your privacy is important to us. This policy explains how we collect, use, 
            store, and protect your personal information when you use our services.
          </p>
        </section>

        <section className="privacy-section">
          <h5>1. Information We Collect</h5>
          <p>We collect different types of data, including:</p>
          <ul>
            <li>Personal Information: Name, email, phone number, and payment details.</li>
            <li>Ride Details: Pickup and drop-off locations, ride history, and preferences.</li>
            <li>Device Information: IP address, browser type, and operating system.</li>
            <li>Cookies & Tracking Data: Used to improve our website and services.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h5>2. How We Use Your Data</h5>
          <p>We use your information for the following purposes:</p>
          <ul>
            <li>To provide and manage ride services efficiently.</li>
            <li>To enhance app security and prevent fraudulent activities.</li>
            <li>To improve customer support and user experience.</li>
            <li>To send important updates, promotions, and service notifications.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h5>3. Data Security</h5>
          <p>
            We implement strong security measures to protect your personal data from unauthorized access, 
            loss, or misuse. Our systems are encrypted, and we regularly update security protocols.
          </p>
        </section>

        <section className="privacy-section">
          <h5>4. Sharing of Information</h5>
          <p>We do not sell or rent your personal data. However, we may share information with:</p>
          <ul>
            <li>Trusted third-party service providers for payment processing and analytics.</li>
            <li>Law enforcement agencies if required by law.</li>
            <li>Partners who help us enhance user experience and safety.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h5>5. Your Rights</h5>
          <p>You have control over your personal data. You can:</p>
          <ul>
            <li>Request a copy of your data.</li>
            <li>Update or delete your personal details.</li>
            <li>Opt-out of promotional communications.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h5>6. Cookies & Tracking</h5>
          <p>
            We use cookies to enhance your browsing experience. You can adjust your browser settings 
            to disable cookies, but some features may not work properly.
          </p>
        </section>

        <section className="privacy-section">
          <h5>7. Changes to This Policy</h5>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page, 
            and we encourage users to review the policy periodically.
          </p>
        </section>

        <section className="privacy-section">
          <h5>8. Contact Us</h5>
          <p>If you have any questions about this policy, you can contact us:</p>
          <p><strong>Email:</strong> nikhi@maverickconsole.com</p>
          <p><strong>Phone:</strong> +91 8889785888</p>
          <p><strong>Address:</strong> 123, Main Street, New Delhi, India</p>
        </section>
      </Container>
      </section>
      {/* Footer */}
      <Footer />
    </div>
  );
};
