import React, { useState, useRef, useEffect } from 'react';
import './ChatBot.css';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Hey! I'm Neil's AI assistant. What would you like to know about his work?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      type: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsLoading(true);

    try {
      console.log('🚀 Sending to webhook:', currentInput);
      
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          chatInput: currentInput,
          // Skip the canned greeting; send recent turns so the bot has context
          conversationHistory: messages.slice(1).map(m => ({
            role: m.type === 'user' ? 'user' : 'assistant',
            content: m.text
          }))
        }),
      });

      console.log('📡 Response status:', response.status);
      console.log('📡 Response headers:', response.headers);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const rawResponse = await response.text();
      console.log('📥 Raw response:', rawResponse);

      let data;
      try {
        data = JSON.parse(rawResponse);
        console.log('✅ Parsed JSON:', data);
      } catch (parseError) {
        console.error('❌ JSON parse error:', parseError);
        throw new Error('Invalid JSON response');
      }

      // Extract the actual message from various possible response formats
      let botResponseText = '';
      
      if (typeof data === 'string') {
        botResponseText = data;
      } else if (data.text) {
        botResponseText = data.text;
      } else if (data.response) {
        botResponseText = data.response;
      } else if (data.message) {
        botResponseText = data.message;
      } else if (data.choices && data.choices[0] && data.choices[0].message) {
        botResponseText = data.choices[0].message.content;
      } else {
        console.error('❌ Unexpected response format:', data);
        botResponseText = 'I received your message! Let me help you with Neil\'s work.';
      }

      // Clean up the response
      botResponseText = String(botResponseText)
        .replace(/^"|"$/g, '') // Remove quotes
        .replace(/\\n/g, '\n')  // Convert escaped newlines
        .replace(/\\"/g, '"')  // Convert escaped quotes
        .trim();

      console.log('💬 Final bot response:', botResponseText);

      const botMessage = {
        type: 'bot',
        text: botResponseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      
    } catch (error) {
      console.error('❌ Full error details:', error);
      
      const errorMessage = {
        type: 'bot',
        text: `Sorry, I'm having trouble connecting right now. Please try again! (Error: ${error.message})`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      {/* Chat Widget */}
      <div className={`chat-widget ${isOpen ? 'open' : 'closed'}`}>
        {isOpen && (
          <div className="chat-window">
            {/* Header */}
            <div className="chat-header">
              <div className="header-info">
                <div className="avatar">🤖</div>
                <div>
                  <h4>Neil's AI Assistant</h4>
                  <span className="status">Online</span>
                </div>
              </div>
              <button 
                className="close-btn"
                onClick={() => setIsOpen(false)}
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div className="messages-container">
              {messages.map((message, index) => (
                <div key={index} className={`message ${message.type}`}>
                  <div className="message-content">
                    <p>{message.text}</p>
                    <span className="timestamp">
                      {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="message bot">
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={sendMessage} className="chat-input-form">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about Neil's services..."
                className="chat-input"
                disabled={isLoading}
              />
              <button 
                type="submit" 
                className="send-btn"
                disabled={isLoading || !inputValue.trim()}
              >
                ➤
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <button 
        className={`chat-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '×' : '💬'}
      </button>
    </div>
  );
};

export default ChatBot;