import { useCallback } from 'react';
import { useNodesState, useEdgesState } from '@xyflow/react';
import { fetchBranchHistory } from '../api';
import { getLayoutedElements } from '../utils/dagreLayout';

const USER_NODE_STYLE = {
  backgroundColor: '#cce5ff',
  border: '1px solid #007bff',
  borderRadius: '8px',
  padding: '10px',
  fontSize: '12px',
  width: 200,
};
const AI_NODE_STYLE = {
  backgroundColor: '#fff',
  border: '1px solid #ccc',
  borderRadius: '8px',
  padding: '10px',
  fontSize: '12px',
  width: 200,
};

/**
 * Tree state (nodes/edges), add user+AI nodes with layout, and handle node click for branching.
 * @param {{ setActiveParentId: function, setMessages: function }} options
 * @returns {{
 *   nodes: Array, setNodes: function, edges: Array, setEdges: function,
 *   onNodesChange: function, onEdgesChange: function,
 *   addUserAndAiNodes: function, handleNodeClick: function
 * }}
 */
export function useTree({ setActiveParentId, setMessages }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const addUserAndAiNodes = useCallback(
    (currentNodes, currentEdges, activeParentId, userPrompt, data) => {
      const newUserNode = {
        id: String(data.user_node_id),
        position: { x: 0, y: 0 },
        data: { label: `You: ${userPrompt.substring(0, 25)}...` },
        style: USER_NODE_STYLE,
      };
      const newAiNode = {
        id: String(data.ai_node_id),
        position: { x: 0, y: 0 },
        data: { label: `AI: ${data.ai_response.substring(0, 25)}...` },
        style: AI_NODE_STYLE,
      };

      const newEdges = [];
      if (activeParentId) {
        newEdges.push({
          id: `e-${activeParentId}-${data.user_node_id}`,
          source: String(activeParentId),
          target: String(data.user_node_id),
          animated: true,
          style: { stroke: '#007bff' },
        });
      }
      newEdges.push({
        id: `e-${data.user_node_id}-${data.ai_node_id}`,
        source: String(data.user_node_id),
        target: String(data.ai_node_id),
      });

      const nextNodes = [...currentNodes, newUserNode, newAiNode];
      const nextEdges = [...currentEdges, ...newEdges];
      const layouted = getLayoutedElements(nextNodes, nextEdges);
      setNodes(layouted.nodes);
      setEdges(layouted.edges);
    },
    [setNodes, setEdges]
  );

  const handleNodeClick = useCallback(
    async (event, node) => {
      setActiveParentId(node.id);
      try {
        const branchHistory = await fetchBranchHistory(node.id);
        setMessages(branchHistory);
      } catch (err) {
        console.error('Failed to load branch history', err);
      }
    },
    [setActiveParentId, setMessages]
  );

  return {
    nodes,
    setNodes,
    edges,
    setEdges,
    onNodesChange,
    onEdgesChange,
    addUserAndAiNodes,
    handleNodeClick,
  };
}
