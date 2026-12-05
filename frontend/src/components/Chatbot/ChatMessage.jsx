import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter'
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash'
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json'
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python'
import oneDark from 'react-syntax-highlighter/dist/esm/styles/prism/one-dark'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Sparkles } from 'lucide-react'

SyntaxHighlighter.registerLanguage('bash', bash)
SyntaxHighlighter.registerLanguage('javascript', javascript)
SyntaxHighlighter.registerLanguage('json', json)
SyntaxHighlighter.registerLanguage('python', python)

const languageAliases = {
  js: 'javascript',
  py: 'python',
  sh: 'bash',
  shell: 'bash',
  ts: 'javascript',
  typescript: 'javascript',
}
const supportedLanguages = new Set(['bash', 'javascript', 'json', 'python'])

const markdownComponents = {
  a({ href, children }) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  },
  pre({ children }) {
    return <>{children}</>
  },
  code({ className, children }) {
    const code = String(children).replace(/\n$/, '')
    const rawLanguage = /language-(\w+)/.exec(className ?? '')?.[1]
    const language = languageAliases[rawLanguage] || rawLanguage
    const isBlock = Boolean(rawLanguage) || code.includes('\n')

    if (!isBlock) {
      return <code className="chat-inline-code">{children}</code>
    }

    if (!supportedLanguages.has(language)) {
      return (
        <pre className="chat-code-block">
          <code>{code}</code>
        </pre>
      )
    }

    return (
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{
          margin: '10px 0',
          border: '1px solid rgba(164, 241, 201, 0.12)',
          borderRadius: '10px',
          background: 'rgba(5, 15, 9, 0.8)',
          fontSize: '11px',
        }}
      >
        {code}
      </SyntaxHighlighter>
    )
  },
}

function ChatMessage({ message }) {
  const isAssistant = message.role === 'assistant'

  return (
    <article
      className={`chat-message${isAssistant ? ' is-assistant' : ' is-user'}${message.isError ? ' is-error' : ''}`}
      aria-label={isAssistant ? 'Assistant response' : 'Your message'}
    >
      <span className="chat-message-avatar" aria-hidden="true">
        {isAssistant ? <Sparkles size={14} /> : 'JP'}
      </span>
      <div className="chat-message-content">
        {isAssistant ? (
          <div className="chat-markdown">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {message.content}
            </ReactMarkdown>
          </div>
        ) : (
          <p>{message.content}</p>
        )}
        {message.model && (
          <span className="chat-model-label">{message.model}</span>
        )}
      </div>
    </article>
  )
}

export default ChatMessage
