import React, { useState } from 'react';
import { Button, Input, List, Avatar, Typography, Drawer, FloatButton } from 'antd';
import { Bot, Send, User, Sparkles } from 'lucide-react';

const { Text } = Typography;

const TeacherCopilot: React.FC = () => {
    const [visible, setVisible] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your AI Teaching Assistant. How can I help you today?", sender: 'bot' },
    ]);
    const [inputValue, setInputValue] = useState('');

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg = { id: Date.now(), text: inputValue, sender: 'user' };
        setMessages([...messages, userMsg]);
        setInputValue('');

        // Simulate AI response
        setTimeout(() => {
            let botResponse = "I can help with that. Here are some suggestions...";
            if (inputValue.toLowerCase().includes('lesson plan')) {
                botResponse = "Here's a draft lesson plan for 'Photosynthesis': \n1. Introduction (10 mins)\n2. Interactive Diagram (15 mins)\n3. Group Activity (20 mins)\n4. Quiz (10 mins)";
            } else if (inputValue.toLowerCase().includes('student')) {
                botResponse = "Based on recent performance, Aarav and Ishita are excelling, while Rohan might need extra support in Mathematics.";
            } else if (inputValue.toLowerCase().includes('quiz')) {
                botResponse = "I can generate a 10-question quiz on 'Fractions' for Class 5A. Would you like me to proceed?";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
        }, 1000);
    };

    return (
        <>
            <FloatButton
                icon={<Sparkles size={20} color="#fff" />}
                type="primary"
                style={{ right: 24, bottom: 80, width: 56, height: 56 }}
                onClick={() => setVisible(true)}
                tooltip="Teacher Co-pilot"
            />

            <Drawer
                title={
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Sparkles size={20} color="#1890ff" />
                        <span>Teacher Co-pilot</span>
                    </div>
                }
                placement="right"
                onClose={() => setVisible(false)}
                open={visible}
                width={400}
                mask={false}
            >
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 16 }}>
                        <List
                            dataSource={messages}
                            renderItem={(item) => (
                                <div style={{
                                    display: 'flex',
                                    justifyContent: item.sender === 'user' ? 'flex-end' : 'flex-start',
                                    marginBottom: 16
                                }}>
                                    <div style={{
                                        display: 'flex',
                                        gap: 8,
                                        flexDirection: item.sender === 'user' ? 'row-reverse' : 'row',
                                        maxWidth: '80%'
                                    }}>
                                        <Avatar
                                            icon={item.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                                            style={{ backgroundColor: item.sender === 'user' ? '#F47920' : '#1890ff' }}
                                        />
                                        <div style={{
                                            backgroundColor: item.sender === 'user' ? '#e6f7ff' : '#f0f2f5',
                                            padding: '8px 12px',
                                            borderRadius: 12,
                                            borderTopRightRadius: item.sender === 'user' ? 0 : 12,
                                            borderTopLeftRadius: item.sender === 'bot' ? 0 : 12
                                        }}>
                                            <Text style={{ whiteSpace: 'pre-wrap' }}>{item.text}</Text>
                                        </div>
                                    </div>
                                </div>
                            )}
                        />
                    </div>

                    <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}>
                        <div style={{ marginBottom: 12, display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
                            <Button size="small" style={{ borderRadius: 12, fontSize: 12 }} onClick={() => setInputValue("Draft a lesson plan for Photosynthesis")}>
                                📝 Draft Lesson Plan
                            </Button>
                            <Button size="small" style={{ borderRadius: 12, fontSize: 12 }} onClick={() => setInputValue("Create a quiz on Fractions")}>
                                ❓ Create Quiz
                            </Button>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <Input
                                placeholder="Ask anything..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onPressEnter={handleSend}
                            />
                            <Button type="primary" icon={<Send size={16} />} onClick={handleSend} />
                        </div>
                    </div>
                </div>
            </Drawer>
        </>
    );
};

export default TeacherCopilot;
