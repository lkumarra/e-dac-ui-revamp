import React from 'react';
import { Typography, Card, Row, Col, Statistic, Table, Button, Progress, Avatar } from 'antd';
import { Users, BookOpen, CheckSquare, Clock, Plus, Sparkles } from 'lucide-react';
import TeacherCopilot from '../components/TeacherCopilot';

const { Title, Paragraph } = Typography;

const TeacherDashboard: React.FC = () => {
    const students = [
        {
            key: '1',
            name: 'Aarav Patel',
            class: 'Class 5A',
            attendance: '95%',
            performance: 88,
        },
        {
            key: '2',
            name: 'Ishita Sharma',
            class: 'Class 5A',
            attendance: '98%',
            performance: 92,
        },
        {
            key: '3',
            name: 'Rohan Gupta',
            class: 'Class 5A',
            attendance: '85%',
            performance: 75,
        },
        {
            key: '4',
            name: 'Ananya Singh',
            class: 'Class 5A',
            attendance: '92%',
            performance: 85,
        },
        {
            key: '5',
            name: 'Vihaan Kumar',
            class: 'Class 5A',
            attendance: '90%',
            performance: 80,
        },
    ];

    const columns = [
        {
            title: 'Student Name',
            dataIndex: 'name',
            key: 'name',
            render: (text: string) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Avatar src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${text}`} />
                    {text}
                </div>
            ),
        },
        {
            title: 'Class',
            dataIndex: 'class',
            key: 'class',
        },
        {
            title: 'Attendance',
            dataIndex: 'attendance',
            key: 'attendance',
        },
        {
            title: 'Performance',
            dataIndex: 'performance',
            key: 'performance',
            render: (score: number) => (
                <Progress percent={score} size="small" status={score >= 90 ? 'success' : score >= 75 ? 'active' : 'exception'} />
            ),
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                    <Title level={2} style={{ margin: 0, color: '#102542' }}>
                        Teacher Dashboard
                    </Title>
                    <Paragraph style={{ margin: 0, color: '#888' }}>Overview of your classes and student progress.</Paragraph>
                </div>
                <Button type="primary" icon={<Plus size={16} />}>Create Assignment</Button>
            </div>

            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ borderRadius: 12 }}>
                        <Statistic
                            title="Total Students"
                            value={42}
                            prefix={<Users size={20} color="#1890ff" />}
                            valueStyle={{ color: '#102542' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ borderRadius: 12 }}>
                        <Statistic
                            title="Assignments"
                            value={12}
                            prefix={<BookOpen size={20} color="#52c41a" />}
                            valueStyle={{ color: '#102542' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ borderRadius: 12 }}>
                        <Statistic
                            title="Pending Reviews"
                            value={5}
                            prefix={<CheckSquare size={20} color="#fa8c16" />}
                            valueStyle={{ color: '#102542' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ borderRadius: 12 }}>
                        <Statistic
                            title="Upcoming Classes"
                            value={3}
                            prefix={<Clock size={20} color="#722ed1" />}
                            valueStyle={{ color: '#102542' }}
                        />
                    </Card>
                </Col>
            </Row>

            <Title level={4} style={{ marginBottom: 16, color: '#102542' }}>AI Tools</Title>
            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
                <Col xs={24} md={8}>
                    <Card
                        hoverable
                        style={{ borderRadius: 12, background: 'linear-gradient(135deg, #102542 0%, #2c5282 100%)' }}
                        bodyStyle={{ padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                    >
                        <div style={{ color: '#fff' }}>
                            <Title level={4} style={{ color: '#fff', margin: 0 }}>Assignment Generator</Title>
                            <Paragraph style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>Create comprehensive assignments instantly.</Paragraph>
                        </div>
                        <Button type="primary" size="large" href="/assignment-generator" style={{ background: '#fff', color: '#102542', border: 'none' }}>
                            Try Now
                        </Button>
                    </Card>
                </Col>
                <Col xs={24} md={8}>
                    <Card
                        hoverable
                        style={{ borderRadius: 12, background: 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)' }}
                        bodyStyle={{ padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                    >
                        <div style={{ color: '#fff' }}>
                            <Title level={4} style={{ color: '#fff', margin: 0 }}>Quiz Generator</Title>
                            <Paragraph style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>Generate engaging quizzes in seconds.</Paragraph>
                        </div>
                        <Button type="primary" size="large" href="/quiz-generator" style={{ background: '#fff', color: '#52c41a', border: 'none' }}>
                            Try Now
                        </Button>
                    </Card>
                </Col>
                <Col xs={24} md={8}>
                    <Card
                        hoverable
                        style={{ borderRadius: 12, background: 'linear-gradient(135deg, #722ed1 0%, #531dab 100%)' }}
                        bodyStyle={{ padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                    >
                        <div style={{ color: '#fff' }}>
                            <Title level={4} style={{ color: '#fff', margin: 0 }}>Lesson Planner</Title>
                            <Paragraph style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>Plan your lessons with AI assistance.</Paragraph>
                        </div>
                        <Button type="primary" size="large" href="/lesson-planner" style={{ background: '#fff', color: '#722ed1', border: 'none' }}>
                            Try Now
                        </Button>
                    </Card>
                </Col>
            </Row>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                    <Card title="Student Performance (Class 5A)" bordered={false} style={{ borderRadius: 12 }}>
                        <Table dataSource={students} columns={columns} pagination={false} scroll={{ x: true }} />
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Quick Actions" bordered={false} style={{ borderRadius: 12, marginBottom: 24 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <Button block>Take Attendance</Button>
                            <Button block>Upload Lesson Plan</Button>
                            <Button block>Send Announcement</Button>
                            <Button block>Schedule Meeting</Button>
                        </div>
                    </Card>

                    <Card title="Upcoming Schedule" bordered={false} style={{ borderRadius: 12 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                <div style={{ background: '#e6f7ff', padding: 8, borderRadius: 8, textAlign: 'center', minWidth: 60 }}>
                                    <div style={{ fontWeight: 'bold', color: '#1890ff' }}>10:00</div>
                                    <div style={{ fontSize: 12, color: '#1890ff' }}>AM</div>
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600 }}>Mathematics - Class 5A</div>
                                    <div style={{ fontSize: 12, color: '#888' }}>Chapter 4: Fractions</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                <div style={{ background: '#fff7e6', padding: 8, borderRadius: 8, textAlign: 'center', minWidth: 60 }}>
                                    <div style={{ fontWeight: 'bold', color: '#fa8c16' }}>11:30</div>
                                    <div style={{ fontSize: 12, color: '#fa8c16' }}>AM</div>
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600 }}>Science - Class 6B</div>
                                    <div style={{ fontSize: 12, color: '#888' }}>Lab Session: Photosynthesis</div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
            <TeacherCopilot />
        </div>
    );
};

export default TeacherDashboard;
