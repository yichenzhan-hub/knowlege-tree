import { api } from './client.js';

export const sendPrompt = async (roadmapId, parentId, promptText) => {
  const response = await api.post('/ask/', {
    roadmap_id: roadmapId,
    parent_id: parentId,
    prompt: promptText,
  });
  return response.data;
};
