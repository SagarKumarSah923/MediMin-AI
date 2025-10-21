import React from 'react';
import './Loader.css';

const Loader = ({ size = 'medium', text = 'Loading...', fullScreen = false }) => {
  const sizeClass = `loader-${size}`;
  const containerClass = fullScreen ? 'loader-fullscreen' : 'loader-container';

  return (
    <div className={containerClass}>
      <div className={`loader ${sizeClass}`}>
        <div className="loader-spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
        </div>
        {text && <div className="loader-text">{text}</div>}
      </div>
    </div>
  );
};

// Specific loader variants
export const HealthAnalysisLoader = () => (
  <Loader 
    size="large" 
    text="Analyzing your health data..." 
    fullScreen={true}
  />
);

export const ChatLoader = () => (
  <Loader 
    size="small" 
    text="AI is thinking..." 
  />
);

export const FormLoader = () => (
  <Loader 
    size="medium" 
    text="Processing your information..." 
  />
);

export default Loader;
