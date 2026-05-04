import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

const API_URL = 'https://api.v1.example.com'; 

// --- LOGIN ---
export const useLogin = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials) => {
      const response = await axios.post(`${API_URL}/login`, credentials);
      return response.data;
    },
    onSuccess: (data) => {
      Cookies.set('token', data.token, { expires: 1 });
      queryClient.invalidateQueries(['userProfile']);
      navigate('/dashboard');
    },
    onError: () => alert("Email və ya şifrə yanlışdır!")
  });
};

// --- REGISTER  ---
export const useRegister = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (userData) => {
      // API-yə qeydiyyat sorğusu göndəririk
      const response = await axios.post(`${API_URL}/register`, userData);
      return response.data;
    },
    onSuccess: (data) => {
      if (data.token) {
        Cookies.set('token', data.token, { expires: 1 });
      }
      alert("Qeydiyyat uğurla tamamlandı!");
      navigate('/dashboard'); 
    },
    onError: (error) => {
      alert("Xəta: Bu email artıq istifadə olunub və ya məlumatlar yanlışdır!");
    }
  });
};

// --- USER DATA ---
export const useUser = () => {
  return useQuery({
    queryKey: ['userProfile'],
    queryFn: async () => {
      const token = Cookies.get('token');
      const response = await axios.get(`${API_URL}/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    },
    enabled: !!Cookies.get('token')
  });
};