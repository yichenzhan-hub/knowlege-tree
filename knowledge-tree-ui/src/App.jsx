import React, { useState, useCallback } from 'react';
import { ChatPanel } from './components/ChatPanel';
import { TreeView } from './components/TreeView';
import { useSession } from './hooks/useSession';
import { useTree } from './hooks/useTree';
import { sendPrompt } from './api';

function App() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isAskLoading, setIsAskLoading] = useState(false);

  const {
    roadmapId,
    activeParentId,
    setActiveParentId,
    startSession,
    isLoading: isSessionLoading,
  } = useSession();

  const {
    nodes,
    setNodes,
    edges,
    setEdges,
    onNodesChange,
    onEdgesChange,
    addUserAndAiNodes,
    handleNodeClick,
  } = useTree({ setActiveParentId, setMessages });

  const handleStartSession = useCallback(async () => {
    try {
      await startSession();
      setMessages([{ role: 'system', content: 'Session started! Ask your first question.' }]);
      setNodes([]);
      setEdges([]);
    } catch {
      setMessages([{ role: 'system', content: 'Failed to connect to backend.' }]);
    }
  }, [startSession, setNodes, setEdges]);

  const handleSendMessage = useCallback(
    async (e) => {
      e.preventDefault();
      if (!inputText.trim() || !roadmapId || isAskLoading) return;

      const userPrompt = inputText;
      setInputText('');
      setMessages((prev) => [...prev, { role: 'user', content: userPrompt }]);
      setIsAskLoading(true);

      try {
        const data = await sendPrompt(roadmapId, activeParentId, userPrompt);
        setMessages((prev) => [...prev, { role: 'assistant', content: data.ai_response }]);
        addUserAndAiNodes(nodes, edges, activeParentId, userPrompt, data);
        setActiveParentId(data.ai_node_id);
      } catch {
        setMessages((prev) => [...prev, { role: 'system', content: 'Error getting response.' }]);
      } finally {
        setIsAskLoading(false);
      }
    },
    [
      inputText,
      roadmapId,
      activeParentId,
      nodes,
      edges,
      isAskLoading,
      addUserAndAiNodes,
      setActiveParentId,
    ]
  );

  const isLoading = isSessionLoading || isAskLoading;

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', fontFamily: 'sans-serif' }}>
      <ChatPanel
        roadmapId={roadmapId}
        activeParentId={activeParentId}
        messages={messages}
        inputText={inputText}
        setInputText={setInputText}
        isLoading={isLoading}
        onStartSession={handleStartSession}
        onSendMessage={handleSendMessage}
      />
      <TreeView
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
      />
    </div>
  );
}

export default App;
