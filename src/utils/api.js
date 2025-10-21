import axios from 'axios';

// Base API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const apiEndpoints = {
  // Authentication
  auth: {
    login: '/auth/login/',
    register: '/auth/register/',
    logout: '/auth/logout/',
    refresh: '/auth/refresh/',
    profile: '/auth/profile/',
  },
  
  // Health assessments
  assessments: {
    list: '/assessments/',
    create: '/assessments/',
    detail: (id) => `/assessments/${id}/`,
    update: (id) => `/assessments/${id}/`,
    delete: (id) => `/assessments/${id}/`,
  },
  
  // Health data
  healthData: {
    list: '/health-data/',
    create: '/health-data/',
    detail: (id) => `/health-data/${id}/`,
    update: (id) => `/health-data/${id}/`,
    delete: (id) => `/health-data/${id}/`,
  },
  
  // AI analysis
  ai: {
    analyze: '/ai/analyze/',
    chat: '/ai/chat/',
    symptoms: '/ai/symptoms/',
    recommendations: '/ai/recommendations/',
  },
  
  // Reports
  reports: {
    list: '/reports/',
    generate: '/reports/generate/',
    detail: (id) => `/reports/${id}/`,
    download: (id) => `/reports/${id}/download/`,
  },
  
  // User management
  users: {
    list: '/users/',
    detail: (id) => `/users/${id}/`,
    update: (id) => `/users/${id}/`,
  },
};

// API service functions
export const apiService = {
  // Authentication services
  auth: {
    login: async (credentials) => {
      const response = await api.post(apiEndpoints.auth.login, credentials);
      return response.data;
    },
    
    register: async (userData) => {
      const response = await api.post(apiEndpoints.auth.register, userData);
      return response.data;
    },
    
    logout: async () => {
      const response = await api.post(apiEndpoints.auth.logout);
      return response.data;
    },
    
    getProfile: async () => {
      const response = await api.get(apiEndpoints.auth.profile);
      return response.data;
    },
    
    updateProfile: async (profileData) => {
      const response = await api.put(apiEndpoints.auth.profile, profileData);
      return response.data;
    },
  },
  
  // Health assessment services
  assessments: {
    getAssessments: async (params = {}) => {
      const response = await api.get(apiEndpoints.assessments.list, { params });
      return response.data;
    },
    
    createAssessment: async (assessmentData) => {
      const response = await api.post(apiEndpoints.assessments.create, assessmentData);
      return response.data;
    },
    
    getAssessment: async (id) => {
      const response = await api.get(apiEndpoints.assessments.detail(id));
      return response.data;
    },
    
    updateAssessment: async (id, assessmentData) => {
      const response = await api.put(apiEndpoints.assessments.update(id), assessmentData);
      return response.data;
    },
    
    deleteAssessment: async (id) => {
      const response = await api.delete(apiEndpoints.assessments.delete(id));
      return response.data;
    },
  },
  
  // Health data services
  healthData: {
    getHealthData: async (params = {}) => {
      const response = await api.get(apiEndpoints.healthData.list, { params });
      return response.data;
    },
    
    createHealthData: async (healthData) => {
      const response = await api.post(apiEndpoints.healthData.create, healthData);
      return response.data;
    },
    
    getHealthDataItem: async (id) => {
      const response = await api.get(apiEndpoints.healthData.detail(id));
      return response.data;
    },
    
    updateHealthData: async (id, healthData) => {
      const response = await api.put(apiEndpoints.healthData.update(id), healthData);
      return response.data;
    },
    
    deleteHealthData: async (id) => {
      const response = await api.delete(apiEndpoints.healthData.delete(id));
      return response.data;
    },
  },
  
  // AI services
  ai: {
    analyzeSymptoms: async (symptomData) => {
      const response = await api.post(apiEndpoints.ai.analyze, symptomData);
      return response.data;
    },
    
    chatWithAI: async (message) => {
      const response = await api.post(apiEndpoints.ai.chat, { message });
      return response.data;
    },
    
    getSymptomSuggestions: async (query) => {
      const response = await api.get(apiEndpoints.ai.symptoms, { params: { q: query } });
      return response.data;
    },
    
    getRecommendations: async (assessmentId) => {
      const response = await api.get(apiEndpoints.ai.recommendations, { 
        params: { assessment_id: assessmentId } 
      });
      return response.data;
    },
  },
  
  // Report services
  reports: {
    getReports: async (params = {}) => {
      const response = await api.get(apiEndpoints.reports.list, { params });
      return response.data;
    },
    
    generateReport: async (reportData) => {
      const response = await api.post(apiEndpoints.reports.generate, reportData);
      return response.data;
    },
    
    getReport: async (id) => {
      const response = await api.get(apiEndpoints.reports.detail(id));
      return response.data;
    },
    
    downloadReport: async (id) => {
      const response = await api.get(apiEndpoints.reports.download(id), {
        responseType: 'blob',
      });
      return response.data;
    },
  },
};

// Utility functions
export const apiUtils = {
  // Handle API errors
  handleError: (error) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      return {
        status,
        message: data.message || data.detail || 'An error occurred',
        errors: data.errors || null,
      };
    } else if (error.request) {
      // Request was made but no response received
      return {
        status: 0,
        message: 'Network error. Please check your connection.',
        errors: null,
      };
    } else {
      // Something else happened
      return {
        status: 0,
        message: error.message || 'An unexpected error occurred',
        errors: null,
      };
    }
  },
  
  // Format API response
  formatResponse: (response) => {
    return {
      success: true,
      data: response.data,
      status: response.status,
    };
  },
  
  // Upload file
  uploadFile: async (file, endpoint) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post(endpoint, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },
  
  // Download file
  downloadFile: async (url, filename) => {
    const response = await api.get(url, {
      responseType: 'blob',
    });
    
    const blob = new Blob([response.data]);
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
  },
};

// Export default api instance
export default api;
