import axios from 'axios';
import { Config, CalculateRequest, CalculationResult, UpdateConfigRequest } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get current configuration
export const getConfig = async (): Promise<Config> => {
  const response = await api.get<Config>('/config');
  return response.data;
};

// Update configuration (admin)
export const updateConfig = async (
  config: UpdateConfigRequest,
  adminKey: string
): Promise<Config> => {
  const response = await api.put<Config>('/config', config, {
    headers: {
      'x-admin-key': adminKey,
    },
  });
  return response.data;
};

// Calculate bill
export const calculateBill = async (
  data: CalculateRequest
): Promise<CalculationResult> => {
  const response = await api.post<CalculationResult>('/calculate', data);
  return response.data;
};

export default api;
