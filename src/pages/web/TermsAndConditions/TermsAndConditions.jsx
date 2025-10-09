import React from 'react';
import { Container } from 'react-bootstrap';
import { WebHeader } from '../../../components/web/Header/WebHeader';
import { Footer } from '../../../components/web/Footer/Footer';

export const TermsAndConditions = () => {
  return (
    <div>
      {/* Header */}
      <WebHeader />

      {/* Hero Section */}
      <section className="terms-hero">
        <Container>
          <h1 className="terms-heading">Terms & Conditions</h1>
          <p>Effective Date: March 2025</p>
        </Container>
      </section>

      {/* Terms & Conditions Content */}
      <Container className="terms-container">
        <section className="terms-section">
          <p>
            Welcome to the Bonjoy App. These Terms & Conditions govern the use of our platform for both drivers and riders. By using our services, you agree to be bound by these terms. We strive to ensure a safe, efficient, and user-friendly experience for all our users. It is essential that you read and understand these terms before using our services, as they outline the rights and responsibilities of all parties involved.
          </p>
        </section>

        <section className="terms-section">
          <h5>1. Terms for Riders</h5>
          <p>
            As a rider, you must provide accurate and up-to-date information when booking a ride to ensure a smooth experience. Respecting the driver, their vehicle, and any other passengers is crucial. Any cancellations must be made within the stipulated timeframe to avoid penalties, ensuring minimal inconvenience to the driver. Payment for rides must be completed through the secure in-app payment system to protect both parties. Additionally, riders are responsible for any damages caused to the vehicle during the trip, including spills, tears, or other harm that may require professional cleaning or repair.
          </p>
        </section>

        <section className="terms-section">
          <h5>2. Terms for Drivers</h5>
          <p>
            Drivers must hold a valid driver’s license and ensure that their vehicle registration, insurance, and all other legal documents are up to date. Maintaining a clean, well-functioning vehicle is a priority, as a positive rider experience directly impacts driver ratings and earnings. Drivers are expected to treat all riders with respect and cannot refuse rides based on race, gender, religion, or any other discriminatory reason. Compliance with all traffic and safety laws is mandatory, and reckless driving, excessive speeding, or using a phone while operating the vehicle is strictly prohibited. Drivers who violate these terms may face suspension or termination from the platform.
          </p>
        </section>

        <section className="terms-section">
          <h5>3. Vehicle Requirements</h5>
          <p>
            All vehicles operating on our platform must meet the highest safety standards. Vehicles should be regularly maintained and pass safety inspections to remain eligible for service. Proper insurance coverage, as required by local laws, must be in place at all times. To ensure reliability, vehicles should not exceed 10 years of age. Additionally, the interior must be clean and free from unpleasant odors, and features such as air conditioning and seat belts must be in proper working condition to provide a comfortable and safe experience for riders.
          </p>
        </section>

        <section className="terms-section">
          <h5>4. Booking & Payment Policy</h5>
          <p>
            Rides must be booked exclusively through the Ride-Sharing App, and any direct bookings outside the platform are strictly prohibited. Drivers must use the in-app tracking system to accurately log trip details, ensuring transparency and security. Payments for rides are processed digitally, and cash transactions are not allowed to maintain a secure financial environment. Refunds will be issued based on the platform’s cancellation policy, and any fraudulent transactions must be reported immediately to prevent misuse of services.
          </p>
        </section>

        <section className="terms-section">
          <h5>5. Cancellation & No-Show Policy</h5>
          <p>
            Riders must cancel their rides at least 5 minutes before the scheduled pickup time to avoid incurring cancellation fees. Frequent cancellations by riders or drivers can lead to penalties, as repeated last-minute cancellations disrupt the efficiency of the platform. If a rider does not arrive within 5 minutes of the driver’s arrival, the driver has the right to cancel the ride and receive a partial fare as compensation. This policy ensures fairness and helps maintain a well-functioning ride-sharing ecosystem.
          </p>
        </section>

        <section className="terms-section">
          <h5>6. Safety & Security</h5>
          <p>
            Safety is our highest priority, and all rides are monitored through our tracking system. Emergency contact options are integrated into the app, allowing both drivers and riders to report incidents or unsafe behavior immediately. Any form of violence, harassment, or misconduct will not be tolerated and may result in immediate suspension from the platform. We encourage all users to report suspicious activity to help maintain a secure environment for everyone.
          </p>
        </section>

        <section className="terms-section">
          <h5>7. Liability & Disclaimer</h5>
          <p>
            Our platform serves as a facilitator connecting riders and drivers. We do not assume responsibility for any accidents, damages, or disputes that may arise during a ride. While we strive to ensure a high standard of service, users agree to take necessary precautions and report any issues through the app's customer support system. Both riders and drivers are advised to exercise caution and adhere to local safety regulations while using our services.
          </p>
        </section>

        <section className="terms-section">
          <h5>8. Changes to Terms</h5>
          <p>
            These Terms & Conditions may be updated periodically to reflect changes in legal requirements, business policies, or platform improvements. Continued use of the Ride-Sharing App after any modifications signifies acceptance of the updated terms. Users are encouraged to review the Terms & Conditions regularly to stay informed of any changes.
          </p>
        </section>

        <section className="terms-section">
          <h5>9. Contact Us</h5>
          <p>If you have any questions regarding these terms, please contact us:</p>
          <p><strong>Email:</strong> nikhi@maverickconsole.com</p>
          <p><strong>Phone:</strong> +91 8889785888</p>
          <p><strong>Address:</strong> 123, Main Street, New Delhi, India</p>
        </section>
      </Container>

      {/* Footer */}
      <Footer />
    </div>
  );
};
