import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello Prashant! I am Nexus AI. I can help you organize your tasks, summarize notes, or give productivity advice. How can I help today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateMockResponse = (userText) => {
    const text = userText.toLowerCase();
    if (text.includes('task') || text.includes('todo')) {
      return "Based on your active tasks, I suggest focusing on the 'Review Q3 marketing metrics' first since it's medium priority and due tomorrow. Would you like me to break it down into smaller steps?";
    }
    if (text.includes('note') || text.includes('idea')) {
      return "I can see you have some recent notes about 'Product Ideas Q4'. Would you like me to summarize the key points or draft a follow-up action plan based on them?";
    }
    if (text.includes('hello') || text.includes('hi')) {
      return "Hi Prashant! Ready to have a productive day? Let me know what you want to focus on.";
    }
    return "That's an interesting point! As your productivity assistant, I'd recommend breaking that down into smaller, actionable tasks. Can I help you organize that in your calendar?";
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessageText = input.trim();
    const userMessage = { role: 'user', content: userMessageText };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const aiResponse = generateMockResponse(userMessageText);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: aiResponse
      }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ marginBottom: '1rem' }}>
        <div>
          <h1 className="page-title text-gradient">AI Assistant</h1>
          <p className="page-subtitle">Your personal productivity co-pilot.</p>
        </div>
      </div>

      <div className="chat-container glass-panel">
        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'assistant' ? <Bot size={20} color="white" /> : <User size={20} color="white" />}
              </div>
              <div className="message-content">
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message assistant">
              <div className="message-avatar">
                <Bot size={20} color="white" />
              </div>
              <div className="message-content">
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  <div className="typing-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'currentColor', animation: 'fadeIn 1s infinite alternate' }}></div>
                  <div className="typing-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'currentColor', animation: 'fadeIn 1s infinite alternate', animationDelay: '0.2s' }}></div>
                  <div className="typing-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'currentColor', animation: 'fadeIn 1s infinite alternate', animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form className="chat-input-area" onSubmit={handleSend}>
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Ask AI anything..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ borderRadius: 'var(--radius-full)', width: '48px', height: '48px', padding: 0 }}
            disabled={isLoading || !input.trim()}
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
