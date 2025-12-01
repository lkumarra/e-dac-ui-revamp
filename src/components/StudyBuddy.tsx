import React, { useState, useRef, useEffect } from 'react';
import { Button, Input, Card, Avatar, Typography } from 'antd';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const { Text } = Typography;

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
}

const StudyBuddy: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: "Hi! I'm your AI Study Buddy. Ask me anything about this chapter!", sender: 'ai' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: 'user'
        };

        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: getMockResponse(userMsg.text),
                sender: 'ai'
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const getMockResponse = (input: string): string => {
        const lowerInput = input.toLowerCase();
        if (lowerInput.includes('number') || lowerInput.includes('count')) {
            return "Numbers help us quantify the world! In this chapter, we learn to count from 1 to 10. Try counting the apples on the page!";
        }
        if (lowerInput.includes('shape') || lowerInput.includes('circle')) {
            return "Shapes are everywhere! A circle is round like a ball, and a square has four equal sides like a box.";
        }
        if (lowerInput.includes('plant') || lowerInput.includes('food')) {
            return "Plants are amazing! They make their own food using sunlight, water, and air. This process is called photosynthesis.";
        }
        if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
            return "Hello there! Ready to learn something new today?";
        }
        return "That's a great question! Based on this chapter, I think it's important to focus on the key concepts highlighted in bold. Would you like me to explain more?";
    };

    return (
        <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
            {!isOpen && (
                <Button
                    type="primary"
                    shape="circle"
                    size="large"
                    icon={<MessageCircle size={24} />}
                    style={{ width: 60, height: 60, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
                    onClick={() => setIsOpen(true)}
                />
            )}

            {isOpen && (
                <Card
                    style={{ width: 350, height: 500, display: 'flex', flexDirection: 'column', boxShadow: '0 8px 24px rgba(0,0,0,0.2)', borderRadius: 16, overflow: 'hidden' }}
                    bodyStyle={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }}
                    title={
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <Bot size={20} style={{ marginRight: 8, color: '#1890ff' }} />
                            <span>Study Buddy</span>
                        </div>
                    }
                    extra={<Button type="text" icon={<X size={16} />} onClick={() => setIsOpen(false)} />}
                >
                    <div style={{ flex: 1, overflowY: 'auto', padding: 16, background: '#f5f5f5' }}>
                        {messages.map(msg => (
                            <div
                                key={msg.id}
                                style={{
                                    display: 'flex',
                                    justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                    marginBottom: 12
                                }}
                            >
                                {msg.sender === 'ai' && <Avatar icon={<Bot size={16} />} style={{ backgroundColor: '#1890ff', marginRight: 8 }} />}
                                <div
                                    style={{
                                        maxWidth: '75%',
                                        padding: '8px 12px',
                                        borderRadius: 12,
                                        backgroundColor: msg.sender === 'user' ? '#1890ff' : '#fff',
                                        color: msg.sender === 'user' ? '#fff' : '#333',
                                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                        borderTopLeftRadius: msg.sender === 'ai' ? 2 : 12,
                                        borderTopRightRadius: msg.sender === 'user' ? 2 : 12,
                                    }}
                                >
                                    <Text style={{ color: 'inherit' }}>{msg.text}</Text>
                                </div>
                                {msg.sender === 'user' && <Avatar icon={<User size={16} />} style={{ backgroundColor: '#87d068', marginLeft: 8 }} />}
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ display: 'flex', alignItems: 'center', color: '#999', fontSize: 12, marginLeft: 40 }}>
                                Study Buddy is typing...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    <div style={{ padding: 12, borderTop: '1px solid #f0f0f0', display: 'flex' }}>
                        <Input
                            placeholder="Ask a question..."
                            value={inputValue}
                            onChange={e => setInputValue(e.target.value)}
                            onPressEnter={handleSend}
                            style={{ borderRadius: 20, marginRight: 8 }}
                        />
                        <Button type="primary" shape="circle" icon={<Send size={16} />} onClick={handleSend} />
                    </div>
                </Card>
            )}
        </div>
    );
};

export default StudyBuddy;
