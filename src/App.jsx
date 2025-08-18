import React, { useState } from 'react';
import SignupPage6 from './components/SignupPage6';
import SignupPage7 from './components/SignupPage7';
import './css/SignupStyles.css'; //Import the css here too for consistency

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    setCurrentStep(2); //move to step 2 (signup page7)
  };

  const previousStep = () => {
    setCurrentStep(1); //move back to step 1 (signup page 6)
  }

  return (
    <div>
      {currentStep === 1 && <SignupPage6
      onContinue={nextStep} />}
      {currentStep === 2 && <SignupPage7  onBack={previousStep}/>}
    </div>
  );
};

export default App;