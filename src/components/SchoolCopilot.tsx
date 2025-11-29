import React, { useState } from 'react';
import { Button, Input, List, Avatar, Typography, FloatButton, Popover } from 'antd';
import { MessageSquare, Send, User, Bot } from 'lucide-react';

const { Text } = Typography;

const SchoolCopilot: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your School Co-pilot. Ask me about admissions, events, or fees.", sender: 'bot' },
    ]);
    const [inputValue, setInputValue] = useState('');

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg = { id: Date.now(), text: inputValue, sender: 'user' };
        setMessages([...messages, userMsg]);
        setInputValue('');

        // Simulate AI response
        setTimeout(() => {
            let botResponse = "I'm not sure about that. Please contact the school administration.";
            const lowerInput = inputValue.toLowerCase();

            if (lowerInput.includes('admission')) {
                botResponse = "Admissions for the next academic year are open! You can apply online via the 'Admissions' tab or visit the school office between 9 AM and 2 PM.";
            } else if (lowerInput.includes('fee') || lowerInput.includes('cost')) {
                botResponse = "The annual tuition fee structure varies by grade. For Class 5, it is approximately ₹45,000 per annum. Please check the 'Fees' section for details.";
            } else if (lowerInput.includes('event') || lowerInput.includes('holiday')) {
                botResponse = "Upcoming events: Annual Sports Day on Dec 15th and Science Exhibition on Dec 22nd. Winter break starts Dec 25th.";
            } else if (lowerInput.includes('contact') || lowerInput.includes('phone')) {
                botResponse = "You can reach us at +91 98765 43210 or email info@demoschool.com.";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
        }, 800);
    };

    const chatContent = (
        <div style={{ width: 300, height: 400, display: 'flex', flexDirection: 'column' }}>
            <div style={{
                background: '#102542',
                color: '#fff',
                padding: '12px 16px',
                borderRadius: '8px 8px 0 0',
                marginBottom: 8,
                fontWeight: 600
            }}>
                School Co-pilot
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px' }}>
                <List
                    dataSource={messages}
                    renderItem={(item) => (
                        <div style={{
                            display: 'flex',
                            justifyContent: item.sender === 'user' ? 'flex-end' : 'flex-start',
                            marginBottom: 12
                        }}>
                            <div style={{
                                display: 'flex',
                                gap: 8,
                                flexDirection: item.sender === 'user' ? 'row-reverse' : 'row',
                                maxWidth: '90%'
                            }}>
                                <Avatar
                                    size={24}
                                    icon={item.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                                    style={{ backgroundColor: item.sender === 'user' ? '#F47920' : '#102542' }}
                                />
                                <div style={{
                                    backgroundColor: item.sender === 'user' ? '#fff7e6' : '#f0f2f5',
                                    padding: '6px 10px',
                                    borderRadius: 12,
                                    fontSize: 13
                                }}>
                                    <Text>{item.text}</Text>
                                </div>
                            </div>
                        </div>
                    )}
                />
            </div>

            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 12, paddingBottom: 4 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                    <Input
                        placeholder="Type a message..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onPressEnter={handleSend}
                        size="small"
                    />
                    <Button type="primary" icon={<Send size={14} />} onClick={handleSend} size="small" />
                </div>
            </div>
        </div>
    );

    return (
        <Popover
            content={chatContent}
            title={null}
            trigger="click"
            open={open}
            onOpenChange={setOpen}
            placement="topRight"
            overlayInnerStyle={{ padding: 0 }}
        >
            <FloatButton
                icon={<MessageSquare size={20} color="#fff" />}
                type="primary"
                style={{ right: 24, bottom: 24, width: 48, height: 48 }}
                tooltip="School Co-pilot"
            />
        </Popover>
    );
};

export default SchoolCopilot;
