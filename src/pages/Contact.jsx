import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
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

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      details: ["support@medimin-ai.com", "info@medimin-ai.com"],
      description: "Send us an email and we'll respond within 24 hours"
    },
    {
      icon: <Phone size={24} />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      description: "Speak with our support team during business hours"
    },
    {
      icon: <MapPin size={24} />,
      title: "Visit Us",
      details: ["123 Health Street", "Medical City, MC 12345"],
      description: "Our headquarters in the heart of Medical City"
    },
    {
      icon: <Clock size={24} />,
      title: "Business Hours",
      details: ["Mon-Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
      description: "We're here to help during these hours"
    }
  ];

  const faqs = [
    {
      question: "How accurate is the AI diagnosis?",
      answer: "Our AI system has a 95% accuracy rate in preliminary assessments. However, it's designed to complement, not replace, professional medical consultation."
    },
    {
      question: "Is my health data secure?",
      answer: "Yes, we use enterprise-grade encryption and follow HIPAA compliance standards to protect your personal health information."
    },
    {
      question: "Can I use this for emergency situations?",
      answer: "No, MediMin-AI is not for emergency situations. If you're experiencing a medical emergency, please call emergency services immediately."
    },
    {
      question: "How much does it cost to use?",
      answer: "Basic health assessments are free. Premium features and detailed analysis are available through our subscription plans."
    },
    {
      question: "Do you have a mobile app?",
      answer: "Yes, our mobile app is available for both iOS and Android devices, providing the same features as our web platform."
    }
  ];

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Contact Us</h1>
            <p className="hero-subtitle">
              Get in touch with our team. We're here to help with any questions 
              about MediMin-AI or your health journey.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info">
        <div className="container">
          <div className="contact-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-card">
                <div className="contact-icon">
                  {info.icon}
                </div>
                <h3>{info.title}</h3>
                <div className="contact-details">
                  {info.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
                <p className="contact-description">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="form-container">
            <div className="form-header">
              <h2>Send us a Message</h2>
              <p>Have a question or need support? We'd love to hear from you.</p>
            </div>

            {isSubmitted ? (
              <div className="form-success">
                <CheckCircle className="success-icon" />
                <h3>Message Sent Successfully!</h3>
                <p>
                  Thank you for contacting us. We've received your message and will 
                  get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="btn btn-secondary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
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
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="technical">Technical Support</option>
                    <option value="billing">Billing Question</option>
                    <option value="feature">Feature Request</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    placeholder="Tell us how we can help you..."
                  />
                </div>
                <div className="form-actions">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-primary btn-large"
                  >
                    {isLoading ? (
                      <>
                        <div className="spinner"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about MediMin-AI</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Chat CTA */}
      <section className="live-chat-cta">
        <div className="container">
          <div className="cta-content">
            <MessageCircle className="cta-icon" />
            <h2>Need Immediate Help?</h2>
            <p>Start a live chat with our AI assistant for instant support</p>
            <button className="btn btn-primary btn-large">
              Start Live Chat
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
