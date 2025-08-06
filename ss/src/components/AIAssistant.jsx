import React, { useState } from 'react';
import './AIAssistant.css';

const AIAssistant = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { type: 'ai', text: 'Привет! Я — твой AI-помощник. Чем могу помочь в твоём путешествии? 🌍' },
  ]);
  const [loading, setLoading] = useState(false);

  // Функция для получения ответа от AI
  const getAIResponse = async (userInput) => {
    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: userInput }),
      });

      if (!response.ok) {
        throw new Error('Ошибка при запросе к AI API');
      }

      const data = await response.json();
      return data.reply || 'Извините, я не смог обработать ваш запрос.';
    } catch (error) {
      console.error('Ошибка:', error);
      return 'Произошла ошибка при обработке вашего запроса.';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const newMessages = [...messages, { type: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const aiReply = await getAIResponse(input);
      setMessages([...newMessages, { type: 'ai', text: aiReply }]);
    } catch (error) {
      setMessages([...newMessages, { type: 'ai', text: 'Произошла ошибка. Попробуйте снова.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-assistant">
      <div className="messages">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.type === 'ai' ? 'ai-message' : 'user-message'}`}
          >
            {message.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Введите сообщение..."
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Отправка...' : 'Отправить'}
        </button>
      </form>
    </div>
  );
};

export default AIAssistant;
