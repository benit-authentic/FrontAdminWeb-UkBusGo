import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export const loginAdmin = async (phone: string, password: string) => {
  const response = await axios.post(
    `${API_URL}/admins/login`,
    { phone, password }
  );
  return response.data;
};
// ...existing code...
