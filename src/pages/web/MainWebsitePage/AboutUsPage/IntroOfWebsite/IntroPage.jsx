import React from 'react';
import intro_img from '../../../../../assets/images/intro-page-img.avif';

export const IntroPage = () => {
  return (
    <div className='web-content-wrapper'>
      <div className="intro-page">
        {/* Content Section */}
        <div className="intro-content">
          <div className="web-section-title">
            <h2>EXPERIENCE THE FREEDOM OF TWO-WHEELER RIDES</h2>
          </div>
          <p className="intro-description">
            Welcome to our new two-wheeler ride-sharing service! Designed to make 
            your daily commutes faster, affordable, and eco-friendly. Whether you're 
            heading to work, running errands, or exploring the city, we offer a 
            convenient and fun way to get there.
          </p>
          <p className="intro-description">
            Join us today and experience a smarter way to ride with our innovative 
            two-wheeler service. Let’s make your journey as smooth as your destination.
          </p>
        </div>

        {/* Image Section */}
        <div className="intro-image">
          <img src={intro_img} alt="Two-wheeler ride sharing" />
        </div>
      </div>
    </div>
  );
};
