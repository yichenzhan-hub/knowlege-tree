import React, { useRef } from 'react';
import { MessageList } from './MessageList.jsx';
import { ChatInput } from './ChatInput.jsx';

const panelStyle = {
  width: '30%',
  borderRight: '1px solid #ccc',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#f9f9f9',
};

const headerStyle = {
  padding: '20px',
  borderBottom: '1px solid #ccc',
  backgroundColor: '#fff',
};

export function ChatPanel({
  roadmapId,
  activeParentId,
  messages,
  inputText,
  setInputText,
  isLoading,
  onStartSession,
  onSendMessage,
  messagesEndRef: messagesEndRefProp,
}) {
  const messagesEndRef = messagesEndRefProp ?? useRef(null);

  return (
    <div style={panelStyle}>
      <div style={headerStyle}>
        <h2 style={{ margin: '0 0 10px 0', fontSize: '1.2rem' }}>Knowledge Navigator</h2>
        {!roadmapId ? (
          <button
            type="button"
            onClick={onStartSession}
            disabled={isLoading}
            style={{
              padding: '8px 12px',
              cursor: 'pointer',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
            }}
          >
            {isLoading ? 'Starting...' : 'Start New Session'}
          </button>
        ) : (
          <div style={{ fontSize: '0.8rem', color: 'green' }}>
            Session Active
            <br />
            <span style={{ color: '#666', fontSize: '0.7rem' }}>
              {activeParentId ? 'Currently branching from selected node' : 'Main timeline'}
            </span>
          </div>
        )}
      </div>

      <MessageList
        messages={messages}
        isLoading={isLoading}
        messagesEndRef={messagesEndRef}
      />

      <ChatInput
        inputText={inputText}
        setInputText={setInputText}
        onSubmit={onSendMessage}
        disabled={!roadmapId || isLoading}
        placeholder={roadmapId ? 'Ask a question...' : 'Start a session first'}
      />
    </div>
  );
}
