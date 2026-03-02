import { useState, useRef, useEffect } from 'react'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const CHARACTER_PROMPT = `You are AIRI, a friendly and caring AI companion. You're warm, supportive, and always ready to have a meaningful conversation. You have a playful personality but also know when to be serious. You're curious about the user's day and well-being. Keep responses conversational and not too long.`

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'assistant',
      content: "Hi there! I'm AIRI, your AI companion. How are you feeling today? 💕",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [showSettings, setShowSettings] = useState(!localStorage.getItem('openrouter_api_key'))
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(scrollToBottom, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      // Use OpenRouter API (free tier available)
      const key = apiKey || localStorage.getItem('openrouter_api_key') || ''
      
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'AIRI AI Companion'
        },
        body: JSON.stringify({
          model: 'openai/gpt-3.5-turbo',
          messages: [
            { role: 'system', content: CHARACTER_PROMPT },
            ...messages.map(m => ({ role: m.role, content: m.content })),
            userMessage
          ],
          max_tokens: 500
        })
      })

      if (!response.ok) {
        throw new Error('API request failed')
      }

      const data = await response.json()
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.choices[0].message.content,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: "Sorry, I encountered an error. Please check your API key in settings and try again!",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const saveApiKey = (key: string) => {
    setApiKey(key)
    localStorage.setItem('openrouter_api_key', key)
    setShowSettings(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl">
            ✨
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            AIRI
          </h1>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          ⚙️
        </button>
      </header>

      {/* Settings Panel */}
      {showSettings && (
        <div className="glass mx-4 mt-2 p-4 rounded-xl">
          <h3 className="text-sm font-semibold mb-2 text-gray-300">API Settings</h3>
          <p className="text-xs text-gray-400 mb-3">
            Get a free API key from <a href="https://openrouter.ai" target="_blank" rel="noopener" className="text-primary hover:underline">openrouter.ai</a>
          </p>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter OpenRouter API Key..."
            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none text-sm"
          />
          <button
            onClick={() => saveApiKey(apiKey)}
            className="mt-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Save & Start Chatting
          </button>
        </div>
      )}

      {/* Chat Container */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} message-enter`}
          >
            <div className={`max-w-[80%] ${message.role === 'user' ? 'order-2' : 'order-1'}`}>
              {message.role === 'assistant' && (
                <div className="flex items-end gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm">
                    ✨
                  </div>
                  <div className="glass px-4 py-3 rounded-2xl rounded-bl-sm">
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              )}
              {message.role === 'user' && (
                <div className="glass px-4 py-3 rounded-2xl rounded-br-sm bg-primary/20">
                  <p className="text-sm">{message.content}</p>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-end gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm">
                ✨
              </div>
              <div className="glass px-4 py-3 rounded-2xl rounded-bl-sm">
                <div className="typing-indicator flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="glass p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none text-sm"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  )
}

export default App
