import React, { useState } from 'react';
import { 
  Activity, 
  Heart, 
  Brain, 
  Calendar, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  BarChart3,
  Plus,
  Eye,
  Download
} from 'lucide-react';
import HealthForm from '../components/HealthForm';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showHealthForm, setShowHealthForm] = useState(false);

  const healthMetrics = [
    {
      title: "Health Score",
      value: "85",
      unit: "/100",
      trend: "+5%",
      icon: <Activity size={24} />,
      color: "#28a745"
    },
    {
      title: "Heart Rate",
      value: "72",
      unit: "bpm",
      trend: "Normal",
      icon: <Heart size={24} />,
      color: "#dc3545"
    },
    {
      title: "Mental Health",
      value: "Good",
      unit: "",
      trend: "Stable",
      icon: <Brain size={24} />,
      color: "#667eea"
    },
    {
      title: "Sleep Quality",
      value: "7.5",
      unit: "hrs",
      trend: "+0.5hrs",
      icon: <Clock size={24} />,
      color: "#6f42c1"
    }
  ];

  const recentAssessments = [
    {
      id: 1,
      date: "2024-01-15",
      symptoms: "Headache, Fatigue",
      status: "Completed",
      risk: "Low",
      recommendations: 3
    },
    {
      id: 2,
      date: "2024-01-10",
      symptoms: "Chest Pain, Shortness of Breath",
      status: "Completed",
      risk: "Medium",
      recommendations: 5
    },
    {
      id: 3,
      date: "2024-01-05",
      symptoms: "Fever, Body Aches",
      status: "Completed",
      risk: "Low",
      recommendations: 4
    }
  ];

  const upcomingReminders = [
    {
      title: "Annual Health Checkup",
      date: "2024-02-15",
      type: "Appointment",
      priority: "High"
    },
    {
      title: "Blood Pressure Check",
      date: "2024-01-25",
      type: "Self-Care",
      priority: "Medium"
    },
    {
      title: "Medication Refill",
      date: "2024-01-20",
      type: "Medication",
      priority: "High"
    }
  ];

  const healthTips = [
    {
      title: "Stay Hydrated",
      description: "Drink at least 8 glasses of water daily to maintain optimal health.",
      category: "General Health"
    },
    {
      title: "Regular Exercise",
      description: "Aim for 30 minutes of moderate exercise most days of the week.",
      category: "Fitness"
    },
    {
      title: "Balanced Diet",
      description: "Include fruits, vegetables, and whole grains in your daily meals.",
      category: "Nutrition"
    }
  ];

  const renderOverview = () => (
    <div className="dashboard-overview">
      {/* Health Metrics */}
      <div className="metrics-grid">
        {healthMetrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-header">
              <div className="metric-icon" style={{ color: metric.color }}>
                {metric.icon}
              </div>
              <div className="metric-trend">
                <TrendingUp size={16} />
                <span>{metric.trend}</span>
              </div>
            </div>
            <div className="metric-content">
              <div className="metric-value">
                {metric.value}
                <span className="metric-unit">{metric.unit}</span>
              </div>
              <div className="metric-title">{metric.title}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Assessments */}
      <div className="dashboard-section">
        <div className="section-header">
          <h3>Recent Health Assessments</h3>
          <button 
            className="btn btn-primary"
            onClick={() => setShowHealthForm(true)}
          >
            <Plus size={18} />
            New Assessment
          </button>
        </div>
        <div className="assessments-list">
          {recentAssessments.map((assessment) => (
            <div key={assessment.id} className="assessment-card">
              <div className="assessment-header">
                <div className="assessment-date">
                  <Calendar size={16} />
                  <span>{assessment.date}</span>
                </div>
                <div className={`assessment-risk risk-${assessment.risk.toLowerCase()}`}>
                  {assessment.risk} Risk
                </div>
              </div>
              <div className="assessment-content">
                <h4>Symptoms: {assessment.symptoms}</h4>
                <div className="assessment-details">
                  <span className="assessment-status">
                    <CheckCircle size={16} />
                    {assessment.status}
                  </span>
                  <span className="assessment-recommendations">
                    {assessment.recommendations} recommendations
                  </span>
                </div>
              </div>
              <div className="assessment-actions">
                <button className="btn btn-secondary btn-sm">
                  <Eye size={16} />
                  View Details
                </button>
                <button className="btn btn-secondary btn-sm">
                  <Download size={16} />
                  Download Report
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Reminders */}
      <div className="dashboard-section">
        <div className="section-header">
          <h3>Upcoming Reminders</h3>
        </div>
        <div className="reminders-list">
          {upcomingReminders.map((reminder, index) => (
            <div key={index} className="reminder-card">
              <div className="reminder-icon">
                <AlertTriangle size={20} />
              </div>
              <div className="reminder-content">
                <h4>{reminder.title}</h4>
                <p>{reminder.date} • {reminder.type}</p>
              </div>
              <div className={`reminder-priority priority-${reminder.priority.toLowerCase()}`}>
                {reminder.priority}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderHealthForm = () => (
    <div className="dashboard-health-form">
      <div className="form-header">
        <h2>New Health Assessment</h2>
        <p>Complete a comprehensive health assessment to get personalized insights</p>
      </div>
      <HealthForm />
    </div>
  );

  const renderReports = () => (
    <div className="dashboard-reports">
      <div className="section-header">
        <h3>Health Reports & Analytics</h3>
        <button className="btn btn-primary">
          <BarChart3 size={18} />
          Generate Report
        </button>
      </div>
      <div className="reports-grid">
        <div className="report-card">
          <FileText className="report-icon" />
          <h4>Monthly Health Summary</h4>
          <p>Comprehensive overview of your health trends</p>
          <button className="btn btn-secondary">View Report</button>
        </div>
        <div className="report-card">
          <BarChart3 className="report-icon" />
          <h4>Symptom Analysis</h4>
          <p>Detailed analysis of your symptom patterns</p>
          <button className="btn btn-secondary">View Report</button>
        </div>
        <div className="report-card">
          <TrendingUp className="report-icon" />
          <h4>Health Trends</h4>
          <p>Track your health improvements over time</p>
          <button className="btn btn-secondary">View Report</button>
        </div>
      </div>
    </div>
  );

  const renderTips = () => (
    <div className="dashboard-tips">
      <div className="section-header">
        <h3>Personalized Health Tips</h3>
      </div>
      <div className="tips-grid">
        {healthTips.map((tip, index) => (
          <div key={index} className="tip-card">
            <div className="tip-category">{tip.category}</div>
            <h4>{tip.title}</h4>
            <p>{tip.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="dashboard">
      <div className="container">
        {/* Dashboard Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Health Dashboard</h1>
            <p>Welcome back! Here's your health overview and insights.</p>
          </div>
          <div className="header-actions">
            <button 
              className="btn btn-primary"
              onClick={() => setShowHealthForm(true)}
            >
              <Plus size={18} />
              New Assessment
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="dashboard-nav">
          <button 
            className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <Activity size={18} />
            Overview
          </button>
          <button 
            className={`nav-tab ${activeTab === 'assessments' ? 'active' : ''}`}
            onClick={() => setActiveTab('assessments')}
          >
            <FileText size={18} />
            Assessments
          </button>
          <button 
            className={`nav-tab ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <BarChart3 size={18} />
            Reports
          </button>
          <button 
            className={`nav-tab ${activeTab === 'tips' ? 'active' : ''}`}
            onClick={() => setActiveTab('tips')}
          >
            <Heart size={18} />
            Health Tips
          </button>
        </div>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'assessments' && showHealthForm && renderHealthForm()}
          {activeTab === 'assessments' && !showHealthForm && (
            <div className="dashboard-assessments">
              <div className="section-header">
                <h3>Health Assessments</h3>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowHealthForm(true)}
                >
                  <Plus size={18} />
                  New Assessment
                </button>
              </div>
              <div className="assessments-list">
                {recentAssessments.map((assessment) => (
                  <div key={assessment.id} className="assessment-card">
                    <div className="assessment-header">
                      <div className="assessment-date">
                        <Calendar size={16} />
                        <span>{assessment.date}</span>
                      </div>
                      <div className={`assessment-risk risk-${assessment.risk.toLowerCase()}`}>
                        {assessment.risk} Risk
                      </div>
                    </div>
                    <div className="assessment-content">
                      <h4>Symptoms: {assessment.symptoms}</h4>
                      <div className="assessment-details">
                        <span className="assessment-status">
                          <CheckCircle size={16} />
                          {assessment.status}
                        </span>
                        <span className="assessment-recommendations">
                          {assessment.recommendations} recommendations
                        </span>
                      </div>
                    </div>
                    <div className="assessment-actions">
                      <button className="btn btn-secondary btn-sm">
                        <Eye size={16} />
                        View Details
                      </button>
                      <button className="btn btn-secondary btn-sm">
                        <Download size={16} />
                        Download Report
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'reports' && renderReports()}
          {activeTab === 'tips' && renderTips()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
