import React from 'react';
import { 
  Brain, 
  Shield, 
  Users, 
  Award, 
  Target, 
  Heart,
  CheckCircle,
  Globe,
  Zap,
  BookOpen
} from 'lucide-react';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <Heart size={32} />,
      title: "Patient-Centered Care",
      description: "Every decision we make is guided by what's best for our users' health and well-being."
    },
    {
      icon: <Shield size={32} />,
      title: "Privacy & Security",
      description: "We maintain the highest standards of data protection and user privacy."
    },
    {
      icon: <Brain size={32} />,
      title: "Innovation",
      description: "We continuously advance our AI technology to provide better health insights."
    },
    {
      icon: <Users size={32} />,
      title: "Accessibility",
      description: "Making quality healthcare guidance accessible to everyone, everywhere."
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief Medical Officer",
      expertise: "Internal Medicine, AI in Healthcare",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Dr. Michael Rodriguez",
      role: "Head of AI Research",
      expertise: "Machine Learning, Medical AI",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Dr. Emily Johnson",
      role: "Clinical Director",
      expertise: "Emergency Medicine, Clinical Research",
      image: "https://images.unsplash.com/photo-1594824388852-8c0b8b0b8b0b?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Dr. David Kim",
      role: "Data Science Lead",
      expertise: "Health Data Analytics, Predictive Modeling",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Company Founded",
      description: "MediMin-AI was established with a vision to democratize healthcare through AI."
    },
    {
      year: "2021",
      title: "First AI Model",
      description: "Launched our first symptom analysis AI model with 85% accuracy."
    },
    {
      year: "2022",
      title: "1M Users",
      description: "Reached our first million users across 25 countries."
    },
    {
      year: "2023",
      title: "FDA Recognition",
      description: "Received FDA recognition for our AI diagnostic assistance tools."
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Expanded to 50+ countries with multi-language support."
    }
  ];

  const certifications = [
    "HIPAA Compliant",
    "ISO 27001 Certified",
    "FDA Recognized",
    "SOC 2 Type II",
    "GDPR Compliant"
  ];

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1>About MediMin-AI</h1>
            <p className="hero-subtitle">
              Pioneering the future of healthcare through artificial intelligence, 
              making quality medical guidance accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                At MediMin-AI, we believe that everyone deserves access to quality healthcare guidance, 
                regardless of their location, financial situation, or time constraints. Our mission is to 
                democratize healthcare by providing intelligent, accurate, and personalized health insights 
                through advanced artificial intelligence.
              </p>
              <p>
                We combine cutting-edge AI technology with medical expertise to create a platform that 
                empowers individuals to make informed decisions about their health, while always emphasizing 
                the importance of professional medical consultation.
              </p>
            </div>
            <div className="mission-stats">
              <div className="stat">
                <div className="stat-number">5M+</div>
                <div className="stat-label">Health Assessments</div>
              </div>
              <div className="stat">
                <div className="stat-number">95%</div>
                <div className="stat-label">Accuracy Rate</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Countries</div>
              </div>
              <div className="stat">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Availability</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="technology">
        <div className="container">
          <div className="tech-content">
            <div className="tech-text">
              <h2>Advanced AI Technology</h2>
              <p>
                Our AI system is built on state-of-the-art machine learning algorithms, trained on 
                millions of medical cases and continuously updated with the latest medical research. 
                We use natural language processing to understand symptoms and deep learning models 
                to provide accurate health insights.
              </p>
              <div className="tech-features">
                <div className="tech-feature">
                  <CheckCircle className="check-icon" />
                  <span>Natural Language Processing for symptom understanding</span>
                </div>
                <div className="tech-feature">
                  <CheckCircle className="check-icon" />
                  <span>Deep learning models trained on medical literature</span>
                </div>
                <div className="tech-feature">
                  <CheckCircle className="check-icon" />
                  <span>Continuous learning from user interactions</span>
                </div>
                <div className="tech-feature">
                  <CheckCircle className="check-icon" />
                  <span>Real-time medical database updates</span>
                </div>
              </div>
            </div>
            <div className="tech-visual">
              <div className="tech-card">
                <Brain className="tech-icon" />
                <h3>AI-Powered Analysis</h3>
                <p>Advanced algorithms provide accurate health insights</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <div className="section-header">
            <h2>Our Expert Team</h2>
            <p>Medical professionals and AI researchers working together</p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-expertise">{member.expertise}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline">
        <div className="container">
          <div className="section-header">
            <h2>Our Journey</h2>
            <p>Key milestones in our mission to revolutionize healthcare</p>
          </div>
          <div className="timeline-container">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-year">{milestone.year}</div>
                <div className="timeline-content">
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="certifications">
        <div className="container">
          <div className="section-header">
            <h2>Certifications & Compliance</h2>
            <p>We maintain the highest standards of security and compliance</p>
          </div>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-item">
                <Award className="cert-icon" />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Us in Revolutionizing Healthcare</h2>
            <p>Be part of the future of healthcare technology</p>
            <div className="cta-actions">
              <a href="#contact" className="btn btn-primary btn-large">
                <Globe size={20} />
                Get Started
              </a>
              <a href="#team" className="btn btn-secondary btn-large">
                <BookOpen size={20} />
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
