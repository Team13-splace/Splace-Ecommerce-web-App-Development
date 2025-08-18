import React, { useState } from 'react';
import '../css/SignupStyles.css';

const SignupPage6 = ({ onContinue }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const handleContinue = () => {
    // basic phone number validation (11digits, only numbers)
    const phoneRegex = /^\d{11}$/;
    if (!phoneNumber) {
      setError('Phone number is required.');
    } else if (!phoneRegex.test(phoneNumber)) {
      setError('Please enter a valid 11-difit phone number.');
    } else {
      setError('');
      if (onContinue) onContinue(); //proceed to the next step if valid
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <img src="/splace-logo.png" alt="Splace Logo" />
        <h2>Welcome, John!</h2>
          <div className="content">
            <p className="progress">1/2</p>
            <p>You're almost set. We just a few quick details to help use personalize your experience on Splace</p>
          </div>
          
        <div className="form-group">
          <input
            type="text"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => {
              setPhoneNumber(e.target.value);
              setError(''); //clear error when user types
          }}
          />
          <p className="note">Used only for secure communication and delivery notifications. We'll never spam you.</p>
          {error && <p className="errormsg" style={{ color: 'red'}}>{error}</p>}
          {/*Display error message if validation fails*/}
        </div>
        <button className="continue-btn" onClick={handleContinue}>
          Continue
        </button>
        <p className="settings-note">You can update these anytime in your profile settings</p>
      </div>
    </div>
  );
};

export default SignupPage6;