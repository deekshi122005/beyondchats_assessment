import { useState } from 'react'
import ChatWindow from '../components/ChatWindow'
import InputBox from '../components/InputBox'
import { sendMessage } from '../services/api'

const ChatPage = () => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSendMessage = async (text) => {
    const userMessage = { text, isUser: true }
    setMessages(prev => [...prev, userMessage])
    setLoading(true)

    try {
      const response = await sendMessage(text)
      const aiMessage = { text: response.reply, isUser: false }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage = { 
        text: 'Sorry, I encountered an error. Please try again.', 
        isUser: false 
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([])
  }

  return (
    <div className="max-w-4xl mx-auto h-screen flex flex-col bg-gradient-to-b from-gray-900 to-black">
      {/* Header */}
      <header className="bg-gray-800/50 backdrop-blur-lg border-b border-gray-700 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-xl">🤖</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">BEYONDCHATS AI</h1>
              <p className="text-sm text-gray-400">Intelligent conversational AI</p>
            </div>
          </div>
          <button
            onClick={clearChat}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            Clear Chat
          </button>
        </div>
      </header>

      {/* Chat Window */}
      <div className="flex-1 overflow-hidden">
        <ChatWindow messages={messages} loading={loading} />
      </div>

      {/* Input Area */}
      <InputBox onSendMessage={handleSendMessage} disabled={loading} />

      {/* Footer */}
      <footer className="bg-gray-900/50 px-6 py-3 border-t border-gray-700">
        <div className="text-center text-sm text-gray-500">
          BEYONDCHATS AI Chatbot • Powered by advanced AI • Your conversations are private
        </div>
      </footer>
    </div>
  )
}

export default ChatPage