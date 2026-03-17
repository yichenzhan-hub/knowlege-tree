import { useState, useCallback } from 'react';
import { startNewRoadmap } from '../api';

const DEFAULT_USER_ID = 'anonymous_local_user';
const DEFAULT_TITLE = 'AI Agent Study Path';

/**
 * Session state and start action for the knowledge tree.
 * @returns {{
 *   roadmapId: string | null,
 *   activeParentId: string | null,
 *   setActiveParentId: function,
 *   startSession: function,
 *   isLoading: boolean
 * }}
 */
export function useSession() {
  const [roadmapId, setRoadmapId] = useState(null);
  const [activeParentId, setActiveParentId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const startSession = useCallback(async (userId = DEFAULT_USER_ID, title = DEFAULT_TITLE) => {
    setIsLoading(true);
    try {
      const data = await startNewRoadmap(userId, title);
      setRoadmapId(data.roadmap_id);
      setActiveParentId(null);
      return data;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    roadmapId,
    activeParentId,
    setActiveParentId,
    startSession,
    isLoading,
  };
}
