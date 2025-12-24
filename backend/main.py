from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from utils.ai_handler import get_ai_response

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuration
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')

# Store chat history (in production, use a database)
chat_history = []

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "service": "BEYONDCHATS AI Chatbot"})

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        
        if not user_message:
            return jsonify({"error": "Message is required"}), 400
        
        # Store user message in history
        chat_history.append({"role": "user", "content": user_message})
        
        # Get AI response
        ai_response = get_ai_response(user_message)
        
        # Store AI response in history
        chat_history.append({"role": "assistant", "content": ai_response})
        
        # Keep only last 50 messages to prevent memory issues
        if len(chat_history) > 50:
            chat_history[:] = chat_history[-50:]
        
        return jsonify({
            "reply": ai_response,
            "timestamp": "just now"
        })
        
    except Exception as e:
        print(f"Error in chat endpoint: {str(e)}")
        return jsonify({"error": "Internal server error", "details": str(e)}), 500

@app.route('/api/history', methods=['GET'])
def get_history():
    return jsonify({
        "history": chat_history[-20:],  # Return last 20 messages
        "total_messages": len(chat_history)
    })

@app.route('/api/clear', methods=['POST'])
def clear_history():
    global chat_history
    chat_history.clear()
    return jsonify({"message": "Chat history cleared successfully"})

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_ENV', 'development') == 'development'
    app.run(host='0.0.0.0', port=port, debug=debug)