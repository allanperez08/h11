// frontend/src/services/apiClient.js
import axios from 'axios';

const apiClient = axios.create({
  // La URL base de tu API de backend
  baseURL: 'http://localhost:5001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;