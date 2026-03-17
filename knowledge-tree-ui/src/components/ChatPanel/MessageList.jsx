import React from 'react';
import { MessageBubble } from './MessageBubble.jsx';

const containerStyle = {
  flex: 1,
  padding: '20px',
  overflowY: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
};

export function MessageList({ messages, isLoading, messagesEndRef }) {
  return (
    <div style={containerStyle}>
      {messages.map((msg, index) => (
        <MessageBubble key={index} msg={msg} index={index} />
      ))}
      {isLoading && messages.length > 0 && (
        <div style={{ alignSelf: 'flex-start', color: '#666', fontSize: '0.9rem' }}>
          Loading context...
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}
