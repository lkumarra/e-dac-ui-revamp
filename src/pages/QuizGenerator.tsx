import React, { useState } from 'react';
import { Typography, Card, Form, Input, Select, Button, Radio, Space } from 'antd';
import { BrainCircuit, PlayCircle } from 'lucide-react';

const { Title, Paragraph } = Typography;
const { Option } = Select;

const QuizGenerator: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [generatedQuiz, setGeneratedQuiz] = useState<any[] | null>(null);

    const onFinish = (values: any) => {
        setLoading(true);
        // Simulate AI generation delay
        setTimeout(() => {
            setLoading(false);
            setGeneratedQuiz([
                { question: `What is the capital of ${values.topic}?`, options: ['Paris', 'London', 'Berlin', 'Madrid'], correct: 0 },
                { question: `Who discovered ${values.topic}?`, options: ['Newton', 'Einstein', 'Darwin', 'Curie'], correct: 1 },
                { question: `When did ${values.topic} happen?`, options: ['1900', '1950', '2000', '2020'], correct: 2 },
            ]);
        }, 2000);
    };

    return (
        <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <Title level={2} style={{ color: '#102542' }}>
                    <BrainCircuit style={{ marginRight: 12, color: '#52c41a' }} />
                    AI Quiz Generator
                </Title>
                <Paragraph style={{ fontSize: 16 }}>
                    Create engaging quizzes in seconds to test knowledge.
                </Paragraph>
            </div>

            <Card style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item name="topic" label="Quiz Topic" rules={[{ required: true }]}>
                        <Input placeholder="e.g., World Capitals, Periodic Table" />
                    </Form.Item>
                    <Form.Item name="class" label="Class/Grade">
                        <Select placeholder="Select class">
                            <Option value="1">Class 1</Option>
                            <Option value="5">Class 5</Option>
                            <Option value="10">Class 10</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="type" label="Quiz Type">
                        <Radio.Group>
                            <Radio.Button value="mcq">Multiple Choice</Radio.Button>
                            <Radio.Button value="truefalse">True/False</Radio.Button>
                            <Radio.Button value="short">Short Answer</Radio.Button>
                        </Radio.Group>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" size="large" block icon={<BrainCircuit size={16} />} loading={loading} style={{ background: '#102542' }}>
                            Generate Quiz
                        </Button>
                    </Form.Item>
                </Form>
            </Card>

            {generatedQuiz && (
                <div style={{ marginTop: 24 }}>
                    <Title level={4} style={{ textAlign: 'center', marginBottom: 16 }}>Preview Quiz</Title>
                    {generatedQuiz.map((q, index) => (
                        <Card key={index} style={{ marginBottom: 16, borderRadius: 12 }}>
                            <Title level={5}>{index + 1}. {q.question}</Title>
                            <Space direction="vertical">
                                {q.options.map((opt: string, i: number) => (
                                    <Radio key={i} disabled>{opt}</Radio>
                                ))}
                            </Space>
                        </Card>
                    ))}
                    <div style={{ textAlign: 'center', marginTop: 24 }}>
                        <Button type="primary" size="large" icon={<PlayCircle size={16} />} style={{ background: '#52c41a', borderColor: '#52c41a' }}>
                            Start Quiz Now
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuizGenerator;
