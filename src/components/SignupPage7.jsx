import React, { useState } from 'react';
import '../css/SignupStyles.css';

const SignupPage7 = ({ onBack }) => {
  const [goal, setGoal] = useState('');

  const handleContinue = () => {
    // Handle form submission logic here
    console.log('Goal:', goal);
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <img src="/splace-logo.png" alt="Splace Logo" />
        <h2>Welcome, John!</h2>
        <div className="content">
          <p className="progress">2/2</p>
          <p className='p-head'>What would you like to do on Splace?</p>
          <p>Choose your main goal to help us tailor your experience</p>
        </div>
       
          <div className="radio-group">
            <p>I'm here to...</p>
            <label className='radio-option'>
            <input className='radio-input'
              type="radio"
              name="goal"
              value="buy"
              checked={goal === 'buy'}
              onChange={(e) => setGoal(e.target.value)}
            />
            Buy items
          </label>
          <label className='radio-option'>
            <input className='radio-input'
              type="radio"
              name="goal"
              value="sell"
              checked={goal === 'sell'}
              onChange={(e) => setGoal(e.target.value)}
            />
            Sell items
          </label>
          <label className='radio-option'>
            <input className='radio-input'
              type="radio"
              name="goal"
              value="both"
              checked={goal === 'both'}
              onChange={(e) => setGoal(e.target.value)}
            />
            Both
          </label>
          </div>
          
    
        <button className="continue-btn" onClick={handleContinue}>
          Continue to My Dashboard
        </button>
        <button className="back-btn" onClick={onBack}>
           &#8592; Back 
        </button>
        <p className="settings-note">You can update these anytime in your profile settings</p>
    </div>
  </div>
  );
};

export default SignupPage7;