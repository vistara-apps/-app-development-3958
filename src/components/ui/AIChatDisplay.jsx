import React from 'react';
import { Bot, User } from 'lucide-react';
import Card from './Card';

const AIChatDisplay = ({ 
  messages, 
  variant = 'withAvatar',
  className = ''
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {messages.map((message, index) => (
        <div 
          key={index}
          className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          {variant === 'withAvatar' && message.role === 'assistant' && (
            <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0">
              <Bot size={16} />
            </div>
          )}
          
          <Card 
            variant="simple" 
            className={`max-w-[80%] p-4 ${
              message.role === 'user' 
                ? 'bg-primary text-white ml-auto' 
                : 'bg-surface'
            }`}
          >
            <div className="text-body whitespace-pre-wrap">
              {message.content}
            </div>
          </Card>
          
          {variant === 'withAvatar' && message.role === 'user' && (
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0">
              <User size={16} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default AIChatDisplay;