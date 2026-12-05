import { useEffect, useRef } from 'react'
import { Bot, RotateCcw, X } from 'lucide-react'
import ChatInput from './ChatInput.jsx'
import ChatMessage from './ChatMessage.jsx'

const suggestedQuestions = [
  'Tell me about Jeya.',
  'What Python projects has he developed?',
  'What are his AI/ML skills?',
  'Describe his TCS experience.',
  'What certifications has he completed?',
]

function ChatWindow({
  id,
  messages,
  input,
  isLoading,
  onInputChange,
  onSend,
  onClear,
  onClose,
}) {
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'end',
    })
  }, [messages, isLoading])

  return (
    <section
      id={id}
      className="chat-window"
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-window-title"
    >
      <header className="chat-header">
        <span className="chat-header-avatar"><Bot size={19} aria-hidden="true" /></span>
        <div className="chat-header-copy">
          <h2 id="chat-window-title">Portfolio assistant</h2>
          <span><i /> Grounded in Jeya&apos;s portfolio</span>
        </div>
        <div className="chat-header-actions">
          <button
            type="button"
            className="chat-header-button"
            onClick={onClear}
            disabled={messages.length === 0 || isLoading}
            aria-label="Clear conversation"
            title="Clear conversation"
          >
            <RotateCcw size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="chat-header-button"
            onClick={onClose}
            aria-label="Close chatbot"
            title="Close chatbot"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="chat-conversation" role="log" aria-live="polite">
        {messages.length === 0 ? (
          <div className="chat-welcome">
            <span className="chat-welcome-mark"><Bot size={21} aria-hidden="true" /></span>
            <p className="chat-welcome-kicker">Jeya&apos;s AI portfolio assistant</p>
            <h3>Curious about my work?</h3>
            <p className="chat-welcome-copy">
              Ask about projects, skills, experience, or certifications.
            </p>
            <div className="chat-suggestions" aria-label="Suggested questions">
              {suggestedQuestions.map((question) => (
                <button
                  type="button"
                  key={question}
                  onClick={() => onSend(question)}
                  disabled={isLoading}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="chat-message-list">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="chat-typing" role="status" aria-label="Assistant is typing">
                <span className="chat-message-avatar"><Bot size={15} aria-hidden="true" /></span>
                <span className="chat-typing-dots"><i /><i /><i /></span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <ChatInput
        inputRef={inputRef}
        value={input}
        onChange={onInputChange}
        onSend={onSend}
        isLoading={isLoading}
      />
      <p className="chat-footnote">AI-generated answers may occasionally be inaccurate.</p>
    </section>
  )
}

export default ChatWindow
