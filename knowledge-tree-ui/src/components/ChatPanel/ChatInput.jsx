import React from 'react';

const formStyle = {
  padding: '20px',
  borderTop: '1px solid #ccc',
  backgroundColor: '#fff',
  display: 'flex',
  gap: '10px',
};

export function ChatInput({
  inputText,
  setInputText,
  onSubmit,
  disabled,
  placeholder,
}) {
  return (
    <form onSubmit={onSubmit} style={formStyle}>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
      <button
        type="submit"
        disabled={disabled || !inputText.trim()}
        style={{
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Send
      </button>
    </form>
  );
}
