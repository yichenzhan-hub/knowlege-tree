import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const bubbleStyle = (role) => ({
  alignSelf: role === 'user' ? 'flex-end' : 'flex-start',
  backgroundColor: role === 'user' ? '#007bff' : role === 'system' ? '#e2e3e5' : '#fff',
  color: role === 'user' ? '#fff' : '#333',
  padding: '10px 15px',
  borderRadius: '8px',
  maxWidth: '85%',
  border: role === 'assistant' ? '1px solid #ccc' : 'none',
  boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
});

const roleLabel = (role) => (role === 'user' ? 'You' : role === 'system' ? 'System' : 'Gemini');

export function MessageBubble({ msg, index }) {
  return (
    <div key={index} style={bubbleStyle(msg.role)}>
      <div style={{ fontSize: '0.75rem', opacity: 0.7, marginBottom: '5px' }}>
        {roleLabel(msg.role)}
      </div>
      <div style={{ lineHeight: '1.4', fontSize: '0.95rem', overflowWrap: 'break-word' }}>
        <ReactMarkdown
          components={{
            code(props) {
              const { children, className, ...rest } = props;
              const match = /language-(\w+)/.exec(className || '');
              const codeString = String(children).replace(/\n$/, '');
              const isBlock = codeString.includes('\n');

              if (!match && !isBlock) {
                return (
                  <code
                    style={{
                      backgroundColor: '#e9ecef',
                      padding: '2px 4px',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                      wordBreak: 'break-word',
                    }}
                    {...rest}
                  >
                    {children}
                  </code>
                );
              }

              return (
                <div
                  style={{
                    marginTop: '10px',
                    marginBottom: '10px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: '1px solid #444',
                    maxWidth: '100%',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: '#2d2d2d',
                      color: '#ccc',
                      padding: '5px 10px',
                      fontSize: '0.75rem',
                      fontFamily: 'sans-serif',
                    }}
                  >
                    <span>{match?.[1] || 'text'}</span>
                    <button
                      type="button"
                      onClick={() => navigator.clipboard.writeText(codeString)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ccc',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                      title="Copy to clipboard"
                    >
                      Copy
                    </button>
                  </div>
                  <SyntaxHighlighter
                    {...rest}
                    PreTag="div"
                    children={codeString}
                    language={match?.[1] || 'text'}
                    style={vscDarkPlus}
                    customStyle={{ margin: 0, padding: '15px', fontSize: '0.85rem', overflowX: 'auto' }}
                  />
                </div>
              );
            },
          }}
        >
          {msg.content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
