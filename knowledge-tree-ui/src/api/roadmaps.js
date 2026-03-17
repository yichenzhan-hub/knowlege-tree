import { api } from './client.js';

export const startNewRoadmap = async (userId, title) => {
  const response = await api.post('/roadmaps/', {
    user_id: userId,
    title: title,
  });
  return response.data;
};
