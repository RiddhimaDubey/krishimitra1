import { useState, useEffect, useRef } from 'react';
import { sendChat } from '../../api/ai';
import { useLanguage } from '../../context/LanguageContext';
import './AIChat.css';

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { language, t } = useLanguage();
  const messagesEndRef = useRef(null);

  const initialMessages = {
    hi: [
      { 
        role: 'assistant', 
        content: 'नमस्ते! मैं कृषिमित्र AI हूं। आपकी खेती में मदद कर सकता हूं। आप क्या जानना चाहेंगे?'
      }
    ],
    en: [
      { 
        role: 'assistant', 
        content: 'Namaste! I am KrishiMitra AI. I can help you with your farming. What would you like to know?'
      }
    ]
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages(initialMessages[language] || initialMessages.en);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await sendChat(userMessage, language);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: language === 'hi' 
          ? 'माफ़ कीजिए, कुछ गड़बड़ हो गई। कृपया पुनः प्रयास करें।'
          : 'Sorry, something went wrong. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleOpen = () => {
    if (messages.length === 0) {
      setMessages(initialMessages[language] || initialMessages.en);
    }
    setIsOpen(true);
  };

  if (!isOpen) {
    return (
      <button className="ai-chat-fab" onClick={handleOpen}>
        <span className="fab-icon">🤖</span>
        <span className="fab-text">{t('Ask AI', 'AI से पूछें')}</span>
      </button>
    );
  }

  return (
    <div className="ai-chat-overlay" onClick={handleClose}>
      <div className="ai-chat-fullpage" onClick={e => e.stopPropagation()}>
        <div className="ai-chat-header">
          <div className="header-left">
            <span className="ai-icon">🤖</span>
            <h3>KrishiMitra AI</h3>
          </div>
          <button className="close-btn" onClick={handleClose}>✕</button>
        </div>
        
        <div className="ai-chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.role}`}>
              <div className="message-content">
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message assistant">
              <div className="message-content loading">
                <span className="typing-indicator">...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="ai-chat-input" onSubmit={handleSubmit}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={language === 'hi' ? 'अपना प्रश्न लिखें...' : 'Type your question...'}
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading || !input.trim()}>
            ➤
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIChat;
