import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Stethoscope, 
  Brain, 
  Shield, 
  Clock, 
  Users, 
  Star,
  ArrowRight,
  CheckCircle,
  Activity,
  Heart,
  Zap
} from 'lucide-react';
import Chatbot from '../components/Chatbot';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: <Brain size={32} />,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms analyze your symptoms and provide intelligent health insights."
    },
    {
      icon: <Shield size={32} />,
      title: "Privacy & Security",
      description: "Your health data is encrypted and secure. We follow strict HIPAA compliance standards."
    },
    {
      icon: <Clock size={32} />,
      title: "24/7 Availability",
      description: "Get instant health guidance anytime, anywhere. No waiting for appointments."
    },
    {
      icon: <Users size={32} />,
      title: "Expert Backed",
      description: "Our AI is trained on medical literature and validated by healthcare professionals."
    }
  ];

  const stats = [
    { number: "1M+", label: "Health Assessments" },
    { number: "95%", label: "Accuracy Rate" },
    { number: "24/7", label: "Availability" },
    { number: "50+", label: "Countries Served" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      content: "MediMin-AI helped me understand my symptoms better and guided me to seek appropriate medical care. It's like having a medical expert in my pocket!",
      rating: 5
    },
    {
      name: "Dr. Michael Chen",
      role: "Healthcare Provider",
      content: "This AI tool is incredibly useful for preliminary assessments. It helps patients make informed decisions about their health.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Patient",
      content: "The symptom checker is so accurate and the explanations are easy to understand. It's given me peace of mind on multiple occasions.",
      rating: 5
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Your AI-Powered
                <span className="gradient-text"> Medical Assistant</span>
              </h1>
              <p className="hero-description">
                Get instant health insights, symptom analysis, and personalized medical guidance 
                powered by advanced artificial intelligence. Make informed health decisions with confidence.
              </p>
              <div className="hero-actions">
                <Link to="/dashboard" className="btn btn-primary btn-large">
                  Start Health Assessment
                  <ArrowRight size={20} />
                </Link>
                <Link to="/about" className="btn btn-secondary btn-large">
                  Learn More
                </Link>
              </div>
              <div className="hero-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-card">
                <Stethoscope className="hero-icon" />
                <h3>AI Health Analysis</h3>
                <p>Advanced algorithms provide accurate health insights</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose MediMin-AI?</h2>
            <p>Experience the future of healthcare with our cutting-edge AI technology</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get health insights in three simple steps</p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <Activity className="step-icon" />
                <h3>Describe Your Symptoms</h3>
                <p>Tell us about your symptoms, duration, and any relevant health information</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <Brain className="step-icon" />
                <h3>AI Analysis</h3>
                <p>Our advanced AI analyzes your information using medical databases and algorithms</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <Heart className="step-icon" />
                <h3>Get Insights</h3>
                <p>Receive personalized health insights, recommendations, and next steps</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our Users Say</h2>
            <p>Trusted by patients and healthcare professionals worldwide</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="star" fill="#ffd700" />
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Take Control of Your Health?</h2>
            <p>Join thousands of users who trust MediMin-AI for their health insights</p>
            <div className="cta-actions">
              <Link to="/dashboard" className="btn btn-primary btn-large">
                <Zap size={20} />
                Start Your Assessment
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-large">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default Home;
