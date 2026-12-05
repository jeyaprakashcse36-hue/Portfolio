import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { sendChatMessage } from '../../services/chatService.js'

const ChatWindow = lazy(() => import('./ChatWindow.jsx'))

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const nextMessageId = useRef(0)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        window.setTimeout(() => triggerRef.current?.focus(), 0)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  function closeChat() {
    setIsOpen(false)
    window.setTimeout(() => triggerRef.current?.focus(), 0)
  }

  async function sendMessage(question) {
    const normalizedQuestion = question.trim()

    if (!normalizedQuestion || isLoading) return

    const userMessage = {
      id: nextMessageId.current++,
      role: 'user',
      content: normalizedQuestion,
    }
    setMessages((currentMessages) => [...currentMessages, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await sendChatMessage(normalizedQuestion)
      const assistantMessage = {
        id: nextMessageId.current++,
        role: 'assistant',
        content: response.answer,
        model: response.model,
      }
      setMessages((currentMessages) => [...currentMessages, assistantMessage])
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : 'An unexpected chatbot error occurred.'

      const errorMessage = {
        id: nextMessageId.current++,
        role: 'assistant',
        content: message,
        isError: true,
      }
      setMessages((currentMessages) => [...currentMessages, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  function clearConversation() {
    setMessages([])
    setInput('')
  }

  return (
    <div className="chatbot-widget">
      {isOpen && (
        <Suspense fallback={<div className="chat-window chat-loading" role="status">Opening assistant…</div>}>
          <ChatWindow
            id="portfolio-chat-window"
            messages={messages}
            input={input}
            isLoading={isLoading}
            onInputChange={setInput}
            onSend={sendMessage}
            onClear={clearConversation}
            onClose={closeChat}
          />
        </Suspense>
      )}
      <button
        className={`chatbot-launcher${isOpen ? ' is-open' : ''}`}
        type="button"
        ref={triggerRef}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="portfolio-chat-window"
        aria-label={isOpen ? 'Close portfolio chatbot' : 'Open portfolio chatbot'}
      >
        {isOpen ? <X size={21} aria-hidden="true" /> : <MessageCircle size={21} aria-hidden="true" />}
        {!isOpen && <span className="chatbot-launcher-label">Ask Jeya&apos;s AI</span>}
      </button>
    </div>
  )
}

export default Chatbot
