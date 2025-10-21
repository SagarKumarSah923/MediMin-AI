import React, { useState } from 'react';
import { User, Calendar, Heart, Activity, AlertCircle, CheckCircle } from 'lucide-react';
import './HealthForm.css';

const HealthForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    symptoms: '',
    duration: '',
    severity: '',
    medicalHistory: '',
    medications: '',
    allergies: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      age: '',
      gender: '',
      height: '',
      weight: '',
      symptoms: '',
      duration: '',
      severity: '',
      medicalHistory: '',
      medications: '',
      allergies: ''
    });
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="health-form">
        <div className="form-success">
          <CheckCircle className="success-icon" />
          <h3>Health Assessment Submitted!</h3>
          <p>
            Thank you for providing your health information. Our AI system is analyzing 
            your data and will provide personalized health insights shortly.
          </p>
          <div className="success-actions">
            <button onClick={resetForm} className="btn btn-secondary">
              Submit Another Assessment
            </button>
            <button className="btn btn-primary">
              View Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="health-form">
      <div className="form-header">
        <h2>Health Assessment Form</h2>
        <p>Please provide your health information for personalized AI analysis</p>
      </div>

      <form onSubmit={handleSubmit} className="form">
        {/* Personal Information */}
        <div className="form-section">
          <h3 className="section-title">
            <User size={20} />
            Personal Information
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="age">Age *</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                required
                min="1"
                max="120"
                placeholder="Enter your age"
              />
            </div>
            <div className="form-group">
              <label htmlFor="gender">Gender *</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                required
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>
          </div>
        </div>

        {/* Physical Measurements */}
        <div className="form-section">
          <h3 className="section-title">
            <Activity size={20} />
            Physical Measurements
          </h3>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="height">Height (cm) *</label>
              <input
                type="number"
                id="height"
                name="height"
                value={formData.height}
                onChange={handleInputChange}
                required
                min="50"
                max="250"
                placeholder="Enter height in cm"
              />
            </div>
            <div className="form-group">
              <label htmlFor="weight">Weight (kg) *</label>
              <input
                type="number"
                id="weight"
                name="weight"
                value={formData.weight}
                onChange={handleInputChange}
                required
                min="10"
                max="300"
                placeholder="Enter weight in kg"
              />
            </div>
          </div>
        </div>

        {/* Current Symptoms */}
        <div className="form-section">
          <h3 className="section-title">
            <AlertCircle size={20} />
            Current Symptoms
          </h3>
          <div className="form-group">
            <label htmlFor="symptoms">Describe your symptoms *</label>
            <textarea
              id="symptoms"
              name="symptoms"
              value={formData.symptoms}
              onChange={handleInputChange}
              required
              rows="4"
              placeholder="Describe your symptoms in detail..."
            />
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="duration">Duration of symptoms *</label>
              <select
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                required
              >
                <option value="">Select duration</option>
                <option value="less-than-1-day">Less than 1 day</option>
                <option value="1-3-days">1-3 days</option>
                <option value="4-7-days">4-7 days</option>
                <option value="1-2-weeks">1-2 weeks</option>
                <option value="more-than-2-weeks">More than 2 weeks</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="severity">Severity *</label>
              <select
                id="severity"
                name="severity"
                value={formData.severity}
                onChange={handleInputChange}
                required
              >
                <option value="">Select severity</option>
                <option value="mild">Mild</option>
                <option value="moderate">Moderate</option>
                <option value="severe">Severe</option>
                <option value="very-severe">Very Severe</option>
              </select>
            </div>
          </div>
        </div>

        {/* Medical History */}
        <div className="form-section">
          <h3 className="section-title">
            <Heart size={20} />
            Medical History
          </h3>
          <div className="form-group">
            <label htmlFor="medicalHistory">Previous medical conditions</label>
            <textarea
              id="medicalHistory"
              name="medicalHistory"
              value={formData.medicalHistory}
              onChange={handleInputChange}
              rows="3"
              placeholder="List any previous medical conditions, surgeries, or treatments..."
            />
          </div>
          <div className="form-group">
            <label htmlFor="medications">Current medications</label>
            <textarea
              id="medications"
              name="medications"
              value={formData.medications}
              onChange={handleInputChange}
              rows="3"
              placeholder="List any medications you are currently taking..."
            />
          </div>
          <div className="form-group">
            <label htmlFor="allergies">Known allergies</label>
            <textarea
              id="allergies"
              name="allergies"
              value={formData.allergies}
              onChange={handleInputChange}
              rows="2"
              placeholder="List any known allergies..."
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-actions">
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary btn-large"
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Analyzing...
              </>
            ) : (
              'Submit Health Assessment'
            )}
          </button>
        </div>

        <div className="form-disclaimer">
          <AlertCircle size={16} />
          <small>
            This form is for informational purposes only. Always consult with a 
            healthcare professional for medical advice and diagnosis.
          </small>
        </div>
      </form>
    </div>
  );
};

export default HealthForm;
