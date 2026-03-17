import { api } from './client.js';

export const fetchBranchHistory = async (nodeId) => {
  const response = await api.get(`/branch/${nodeId}`);
  return response.data.context;
};
