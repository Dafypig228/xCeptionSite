import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: 'PANDA LINK ESTABLISHED. READY FOR QUERIES.',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
        const history = messages.map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
        }));

        const responseText = await sendMessageToGemini(userMsg.text, history);

        const aiMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: responseText,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
        console.error("Chat error", e);
    } finally {
        setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="flex flex-col h-[500px] w-full bg-black border-2 border-white relative group overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.1)]">
      {/* Decorative Corners - Panda Style */}
      <div className="absolute top-0 left-0 w-8 h-8 bg-white"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 bg-white"></div>

      <div className="bg-white p-3 border-b-2 border-white flex items-center justify-between z-10">
        <h3 className="font-display text-black text-xl flex items-center gap-2 tracking-tighter">
            <i className="fas fa-paw"></i>
            PANDA_COMMS
        </h3>
        <span className="font-mono text-xs text-black font-bold">ONLINE</span>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 font-mono text-sm bg-black relative z-10">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-4 border ${
                msg.role === 'user'
                  ? 'border-white bg-white text-black'
                  : 'border-gray-700 bg-black text-white'
              }`}
            >
              <p className="uppercase leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="text-white font-mono text-xs animate-pulse pl-2">
                > CRUNCHING BAMBOO...
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-black border-t border-white/20 z-10">
        <div className="flex gap-0 border border-white">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="TYPE COMMAND..."
            className="flex-1 bg-black text-white px-4 py-3 font-mono text-sm focus:outline-none placeholder-gray-600"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className={`px-8 bg-white text-black font-bold font-display uppercase tracking-wider hover:bg-gray-200 transition-colors ${isLoading ? 'opacity-50' : ''}`}
          >
            TX
          </button>
        </div>
      </div>
    </div>
  );
};