import React, { useState } from 'react';
import { Typography, Card, Form, Input, Select, Button } from 'antd';
import { FileText, Sparkles } from 'lucide-react';

const { Title, Paragraph } = Typography;
const { Option } = Select;

const AssignmentGenerator: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [generatedAssignment, setGeneratedAssignment] = useState<string | null>(null);

    const onFinish = (values: any) => {
        setLoading(true);
        // Simulate AI generation delay
        setTimeout(() => {
            setLoading(false);
            setGeneratedAssignment(`
                Assignment: ${values.topic}
                Subject: ${values.subject}
                Difficulty: ${values.difficulty}
                
                1. Explain the core concepts of ${values.topic}.
                2. Compare and contrast different approaches to ${values.topic}.
                3. Solve the following problem related to ${values.topic}...
                4. Case study analysis...
                5. Conclusion and summary.
            `);
        }, 2000);
    };

    return (
        <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <Title level={2} style={{ color: '#102542' }}>
                    <Sparkles style={{ marginRight: 12, color: '#F47920' }} />
                    AI Assignment Generator
                </Title>
                <Paragraph style={{ fontSize: 16 }}>
                    Generate comprehensive assignments instantly using AI.
                </Paragraph>
            </div>

            <Card style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item name="subject" label="Subject" rules={[{ required: true }]}>
                        <Select placeholder="Select a subject">
                            <Option value="Mathematics">Mathematics</Option>
                            <Option value="Science">Science</Option>
                            <Option value="English">English</Option>
                            <Option value="History">History</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="topic" label="Topic" rules={[{ required: true }]}>
                        <Input placeholder="e.g., Algebra, Photosynthesis, Shakespeare" />
                    </Form.Item>
                    <Form.Item name="difficulty" label="Difficulty Level" rules={[{ required: true }]}>
                        <Select placeholder="Select difficulty">
                            <Option value="Easy">Easy</Option>
                            <Option value="Medium">Medium</Option>
                            <Option value="Hard">Hard</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="questions" label="Number of Questions">
                        <Input type="number" placeholder="5" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" size="large" block icon={<Sparkles size={16} />} loading={loading} style={{ background: '#102542' }}>
                            Generate Assignment
                        </Button>
                    </Form.Item>
                </Form>
            </Card>

            {generatedAssignment && (
                <Card style={{ marginTop: 24, borderRadius: 16, background: '#f9f9f9' }}>
                    <Title level={4}><FileText size={20} style={{ marginRight: 8 }} /> Generated Assignment</Title>
                    <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{generatedAssignment}</pre>
                    <Button type="default" style={{ marginTop: 16 }}>Download PDF</Button>
                </Card>
            )}
        </div>
    );
};

export default AssignmentGenerator;
