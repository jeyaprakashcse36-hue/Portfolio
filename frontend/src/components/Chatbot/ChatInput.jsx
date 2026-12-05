import { ArrowUp, LoaderCircle } from 'lucide-react'

function ChatInput({ inputRef, value, onChange, onSend, isLoading }) {
  function handleSubmit(event) {
    event.preventDefault()
    const question = value.trim()

    if (question && !isLoading) onSend(question)
  }

  return (
    <form className="chat-composer" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="portfolio-chat-input">
        Ask a question about Jeya
      </label>
      <input
        id="portfolio-chat-input"
        ref={inputRef}
        autoComplete="off"
        placeholder="Ask me anything..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={isLoading}
      />
      <button
        className="chat-send-button"
        type="submit"
        aria-label={isLoading ? 'Waiting for assistant response' : 'Send message'}
        disabled={!value.trim() || isLoading}
      >
        {isLoading ? (
          <LoaderCircle size={16} className="chat-spinner" aria-hidden="true" />
        ) : (
          <ArrowUp size={17} aria-hidden="true" />
        )}
      </button>
    </form>
  )
}

export default ChatInput
