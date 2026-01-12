import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchUsers = async () => {
  const token = localStorage.getItem('adminToken');
  const response = await axios.get(`${API_URL}/users/`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return response.data;
};

/**
 * Récupère tous les étudiants via l'API admin
 */
export const fetchStudents = async () => {
  const token = localStorage.getItem('adminToken');
  const response = await axios.get(`${API_URL}/admins/students`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return response.data;
};

/**
 * Récupère tous les chauffeurs via l'API admin
 */
export const fetchDrivers = async () => {
  const token = localStorage.getItem('adminToken');
  const response = await axios.get(`${API_URL}/admins/drivers`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return response.data;
};

// Tu pourras ajouter d'autres fonctions (create, update, delete) ici plus tard
