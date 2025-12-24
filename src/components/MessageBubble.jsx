const MessageBubble = ({ message, isUser }) => {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-xs md:max-w-md lg:max-w-lg rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-blue-600 text-white rounded-br-none'
            : 'bg-gray-800 text-gray-100 rounded-bl-none'
        }`}
      >
        <div className="flex items-center space-x-2 mb-1">
          {!isUser && (
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
          )}
          <span className="text-xs font-semibold">
            {isUser ? 'You' : 'BEYONDCHATS AI'}
          </span>
          {isUser && (
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"></div>
          )}
        </div>
        <p className="whitespace-pre-wrap">{message}</p>
        <div className={`text-xs mt-2 ${isUser ? 'text-blue-200' : 'text-gray-400'} text-right`}>
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  )
}

export default MessageBubble