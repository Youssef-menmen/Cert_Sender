import axios from 'axios';

// ============================================================
// CLÉ DU DÉPLOIEMENT :
//
// En LOCAL  → REACT_APP_API_URL n'est pas défini
//             donc on utilise 'http://localhost:8080/api'
//
// En PROD   → REACT_APP_API_URL est défini dans Netlify
//             avec la valeur 'https://certsender-backend.onrender.com/api'
//             React lit automatiquement cette variable au moment du build
// ============================================================
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

// Instance principale pour les requêtes normales
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000, // 2 minutes (envoi de gros fichiers)
});

// Instance séparée pour le health check (timeout court : 4 secondes)
const healthApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 4000,
});

// ---- Envoi des certificats PDF ----
export const sendCertificates = async (files, emailSubject, emailBody, onProgress) => {
  const formData = new FormData();
  files.forEach(file => formData.append('files', file));
  formData.append('emailSubject', emailSubject);
  formData.append('emailBody', emailBody);

  const response = await api.post('/emails/send', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(percent);
      }
    },
  });
  return response.data;
};

// ---- Historique ----
export const getLogs = async () => {
  const response = await api.get('/emails/logs');
  return response.data;
};

export const clearHistory = async () => {
  const response = await api.delete('/emails/logs');
  return response.data;
};

// ---- Statistiques dashboard ----
export const getDashboardStats = async () => {
  const response = await api.get('/emails/stats');
  return response.data;
};

// ---- Vérification connexion backend ----
export const checkBackendHealth = async () => {
  try {
    const response = await healthApi.get('/emails/health');
    return response.data?.status === 'UP';
  } catch (error) {
    console.warn('Backend non accessible:', error.message);
    return false;
  }
};

export default api;
