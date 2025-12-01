import React, { useState } from 'react';
import { Typography, Card, Form, Input, Select, Button, Timeline, Tag, Spin, Row, Col } from 'antd';
import { BookOpen, Clock, CheckCircle, Sparkles, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;

const LessonPlanner: React.FC = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [plan, setPlan] = useState<any[] | null>(null);

    const onFinish = (values: any) => {
        setLoading(true);
        // Simulate AI generation delay
        setTimeout(() => {
            setLoading(false);
            if (values.topic.toLowerCase().includes('plant') || values.topic.toLowerCase().includes('photo')) {
                setPlan([
                    { time: '0-5 mins', title: 'Icebreaker: The Green World', content: 'Show a time-lapse video of a plant growing. Ask students: "What does a plant need to grow?"', type: 'intro' },
                    { time: '5-15 mins', title: 'Core Concept: Photosynthesis', content: 'Explain the process using the "Factory" analogy. Sunlight + Water + CO2 = Food (Sugar) + Oxygen.', type: 'teach' },
                    { time: '15-30 mins', title: 'Group Activity: Leaf Tracing', content: 'Students go outside, collect leaves, and trace them. Label parts: Veins, Stem, Blade.', type: 'activity' },
                    { time: '30-40 mins', title: 'Interactive Quiz', content: 'Run a quick 5-question quiz using the Quiz Dashboard to check understanding.', type: 'assess' },
                    { time: '40-45 mins', title: 'Wrap Up & Homework', content: 'Assign "Draw your favorite plant" for homework.', type: 'close' }
                ]);
            } else {
                setPlan([
                    { time: '0-5 mins', title: 'Introduction & Hook', content: `Start with an interesting fact about ${values.topic}.`, type: 'intro' },
                    { time: '5-20 mins', title: 'Direct Instruction', content: `Teach the main concepts of ${values.topic} using visual aids.`, type: 'teach' },
                    { time: '20-35 mins', title: 'Guided Practice', content: 'Students work in pairs to solve problems or discuss the topic.', type: 'activity' },
                    { time: '35-45 mins', title: 'Assessment & Closure', content: 'Exit ticket: Write down one thing you learned today.', type: 'close' }
                ]);
            }
        }, 2000);
    };

    return (
        <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
            <Button icon={<ArrowLeft size={16} />} onClick={() => navigate('/teacher')} style={{ marginBottom: 24 }}>
                Back to Dashboard
            </Button>

            <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <Title level={2} style={{ color: '#102542', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Sparkles size={32} style={{ color: '#722ed1', marginRight: 12 }} />
                    Smart Lesson Planner
                </Title>
                <Paragraph style={{ fontSize: 18, color: '#666' }}>
                    Generate structured, engaging lesson plans in seconds using AI.
                </Paragraph>
            </div>

            <Row gutter={[48, 24]}>
                <Col xs={24} lg={8}>
                    <Card title="Lesson Details" style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                        <Form layout="vertical" onFinish={onFinish}>
                            <Form.Item name="topic" label="Topic / Chapter" rules={[{ required: true, message: 'Please enter a topic' }]}>
                                <Input placeholder="e.g., Photosynthesis, Fractions" size="large" />
                            </Form.Item>
                            <Form.Item name="grade" label="Grade Level" rules={[{ required: true }]}>
                                <Select placeholder="Select Grade" size="large">
                                    <Option value="1">Class 1</Option>
                                    <Option value="2">Class 2</Option>
                                    <Option value="3">Class 3</Option>
                                    <Option value="4">Class 4</Option>
                                    <Option value="5">Class 5</Option>
                                </Select>
                            </Form.Item>
                            <Form.Item name="duration" label="Duration" initialValue="45">
                                <Select size="large">
                                    <Option value="30">30 Minutes</Option>
                                    <Option value="45">45 Minutes</Option>
                                    <Option value="60">60 Minutes</Option>
                                </Select>
                            </Form.Item>
                            <Button type="primary" htmlType="submit" size="large" block loading={loading} style={{ background: '#722ed1', borderColor: '#722ed1', height: 48, fontSize: 16 }}>
                                {loading ? 'Generating...' : 'Generate Lesson Plan'}
                            </Button>
                        </Form>
                    </Card>
                </Col>

                <Col xs={24} lg={16}>
                    {plan ? (
                        <Card style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                <Title level={3} style={{ margin: 0 }}>Generated Plan</Title>
                                <div style={{ display: 'flex', gap: 12 }}>
                                    <Button icon={<CheckCircle size={16} />}>Save Plan</Button>
                                    <Button type="primary" onClick={() => navigate('/quiz-generator')}>Generate Quiz</Button>
                                    <Button onClick={() => navigate('/assignment-generator')}>Create Assignment</Button>
                                </div>
                            </div>
                            <Timeline mode="left">
                                {plan.map((item, index) => (
                                    <Timeline.Item
                                        key={index}
                                        label={<Text strong style={{ fontSize: 16 }}>{item.time}</Text>}
                                        color={item.type === 'intro' ? 'green' : item.type === 'teach' ? 'blue' : item.type === 'activity' ? 'orange' : 'purple'}
                                    >
                                        <Card size="small" style={{ borderRadius: 8, marginBottom: 16, border: '1px solid #f0f0f0' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                                                {item.type === 'intro' && <Sparkles size={16} style={{ marginRight: 8, color: '#52c41a' }} />}
                                                {item.type === 'teach' && <BookOpen size={16} style={{ marginRight: 8, color: '#1890ff' }} />}
                                                {item.type === 'activity' && <Clock size={16} style={{ marginRight: 8, color: '#fa8c16' }} />}
                                                <Text strong>{item.title}</Text>
                                            </div>
                                            <Paragraph style={{ margin: 0, color: '#666' }}>{item.content}</Paragraph>
                                        </Card>
                                    </Timeline.Item>
                                ))}
                            </Timeline>
                        </Card>
                    ) : (
                        <div style={{ height: '100%', minHeight: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f9f9f9', borderRadius: 16, border: '2px dashed #e8e8e8' }}>
                            {loading ? (
                                <Spin size="large" tip="AI is crafting your lesson plan..." />
                            ) : (
                                <>
                                    <img src="https://cdn-icons-png.flaticon.com/512/7486/7486831.png" alt="AI" style={{ width: 120, opacity: 0.5, marginBottom: 24 }} />
                                    <Title level={4} style={{ color: '#999' }}>Ready to plan your next class?</Title>
                                    <Text type="secondary">Enter the details on the left to get started.</Text>
                                </>
                            )}
                        </div>
                    )}
                </Col>
            </Row>
        </div>
    );
};

export default LessonPlanner;
