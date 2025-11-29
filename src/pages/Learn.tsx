import React from 'react';
import { Typography, Card, Row, Col, Input, Select, Button, Tag, Avatar } from 'antd';
import { Filter, BookOpen, Video, FileText, PlayCircle } from 'lucide-react';

const { Title } = Typography;
const { Search: SearchInput } = Input;

const Learn: React.FC = () => {
    const subjects = ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi', 'Computer Science'];
    const contentTypes = [
        { label: 'All', value: 'all' },
        { label: 'Videos', value: 'video' },
        { label: 'E-Books', value: 'ebook' },
        { label: 'Worksheets', value: 'worksheet' },
    ];

    const learningContent = [
        {
            id: 1,
            title: 'Introduction to Algebra',
            subject: 'Mathematics',
            type: 'Video',
            duration: '15 mins',
            thumbnail: 'https://placehold.co/300x200/102542/FFF?text=Algebra',
        },
        {
            id: 2,
            title: 'The Solar System',
            subject: 'Science',
            type: 'E-Book',
            pages: '24 pages',
            thumbnail: 'https://placehold.co/300x200/F47920/FFF?text=Solar+System',
        },
        {
            id: 3,
            title: 'Grammar: Parts of Speech',
            subject: 'English',
            type: 'Worksheet',
            questions: '20 questions',
            thumbnail: 'https://placehold.co/300x200/52c41a/FFF?text=Grammar',
        },
        {
            id: 4,
            title: 'History of India',
            subject: 'Social Studies',
            type: 'Video',
            duration: '25 mins',
            thumbnail: 'https://placehold.co/300x200/1890ff/FFF?text=History',
        },
        {
            id: 5,
            title: 'Python Basics',
            subject: 'Computer Science',
            type: 'Video',
            duration: '45 mins',
            thumbnail: 'https://placehold.co/300x200/722ed1/FFF?text=Python',
        },
        {
            id: 6,
            title: 'Matter and its Properties',
            subject: 'Science',
            type: 'E-Book',
            pages: '18 pages',
            thumbnail: 'https://placehold.co/300x200/eb2f96/FFF?text=Matter',
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <Title level={2} style={{ margin: 0, color: '#102542' }}>
                    Learning Repository
                </Title>
                <div style={{ display: 'flex', gap: 16 }}>
                    <SearchInput placeholder="Search topics..." style={{ width: 300 }} />
                    <Button icon={<Filter size={16} />}>Filters</Button>
                </div>
            </div>

            <Card style={{ marginBottom: 24, borderRadius: 12 }}>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <Select defaultValue="all" style={{ width: 150 }} options={[{ label: 'All Subjects', value: 'all' }, ...subjects.map(s => ({ label: s, value: s }))]} />
                    <Select defaultValue="all" style={{ width: 150 }} options={contentTypes} />
                    <Select defaultValue="latest" style={{ width: 150 }} options={[{ label: 'Latest', value: 'latest' }, { label: 'Popular', value: 'popular' }]} />
                </div>
            </Card>

            <Row gutter={[24, 24]}>
                {learningContent.map((item) => (
                    <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
                        <Card
                            hoverable
                            cover={<img alt={item.title} src={item.thumbnail} style={{ borderRadius: '12px 12px 0 0', height: 160, objectFit: 'cover' }} />}
                            style={{ borderRadius: 12, overflow: 'hidden' }}
                            actions={[
                                <Button type="link" icon={<PlayCircle size={16} />}>Start</Button>,
                                <Button type="link">Details</Button>
                            ]}
                        >
                            <Card.Meta
                                avatar={
                                    <Avatar
                                        icon={
                                            item.type === 'Video' ? <Video size={16} /> :
                                                item.type === 'E-Book' ? <BookOpen size={16} /> :
                                                    <FileText size={16} />
                                        }
                                        style={{ backgroundColor: '#f0f2f5', color: '#102542' }}
                                    />
                                }
                                title={item.title}
                                description={
                                    <div>
                                        <div style={{ marginBottom: 8 }}>{item.subject}</div>
                                        <Tag color={item.type === 'Video' ? 'blue' : item.type === 'E-Book' ? 'green' : 'orange'}>
                                            {item.type}
                                        </Tag>
                                        <span style={{ fontSize: 12, color: '#888', marginLeft: 8 }}>
                                            {item.duration || item.pages || item.questions}
                                        </span>
                                    </div>
                                }
                            />
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default Learn;
