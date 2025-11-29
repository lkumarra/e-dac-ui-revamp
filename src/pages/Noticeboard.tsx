import React from 'react';
import { Typography, List, Card, Tag, Calendar, Badge, Row, Col } from 'antd';
import { Bell, Calendar as CalendarIcon, AlertCircle } from 'lucide-react';
import type { Dayjs } from 'dayjs';

const { Title, Paragraph, Text } = Typography;

const Noticeboard: React.FC = () => {
    const notices = [
        {
            id: 1,
            title: 'School Closed for Winter Break',
            date: '2023-12-20',
            type: 'Holiday',
            content: 'The school will remain closed for winter break from Dec 25th to Jan 5th. Classes will resume on Jan 6th.',
            important: true,
        },
        {
            id: 2,
            title: 'Annual Sports Day Registration',
            date: '2023-12-10',
            type: 'Event',
            content: 'Registration for the Annual Sports Day is now open. Interested students can register with their class teachers.',
            important: false,
        },
        {
            id: 3,
            title: 'Parent-Teacher Meeting',
            date: '2023-12-05',
            type: 'Meeting',
            content: 'A PTM is scheduled for this Saturday to discuss student progress. All parents are requested to attend.',
            important: true,
        },
        {
            id: 4,
            title: 'Science Exhibition Winners',
            date: '2023-11-28',
            type: 'Announcement',
            content: 'Congratulations to all the winners of the inter-school science exhibition. The list of winners is displayed on the main notice board.',
            important: false,
        },
    ];

    const dateCellRender = (value: Dayjs) => {
        const listData = notices.filter(notice => notice.date === value.format('YYYY-MM-DD'));
        return (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {listData.map((item) => (
                    <li key={item.id}>
                        <Badge status={item.important ? 'error' : 'success'} text={item.title.substring(0, 10) + '...'} />
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                <div style={{ background: '#fff', padding: 12, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <Bell color="#F47920" size={24} />
                </div>
                <div>
                    <Title level={2} style={{ margin: 0, color: '#102542' }}>
                        Noticeboard
                    </Title>
                    <Paragraph style={{ margin: 0, color: '#888' }}>Stay updated with the latest announcements.</Paragraph>
                </div>
            </div>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                    <List
                        grid={{ gutter: 16, column: 1 }}
                        dataSource={notices}
                        renderItem={(item) => (
                            <List.Item>
                                <Card
                                    hoverable
                                    style={{ borderRadius: 12, borderLeft: item.important ? '4px solid #ff4d4f' : '4px solid #52c41a' }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                                        <div>
                                            <Title level={5} style={{ margin: 0 }}>{item.title}</Title>
                                            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                                                <Tag color={item.type === 'Holiday' ? 'magenta' : item.type === 'Event' ? 'blue' : 'geekblue'}>
                                                    {item.type}
                                                </Tag>
                                                {item.important && <Tag icon={<AlertCircle size={12} />} color="error">Important</Tag>}
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#888' }}>
                                            <CalendarIcon size={14} />
                                            <Text type="secondary" style={{ fontSize: 12 }}>{item.date}</Text>
                                        </div>
                                    </div>
                                    <Paragraph ellipsis={{ rows: 2 }} style={{ margin: 0 }}>
                                        {item.content}
                                    </Paragraph>
                                </Card>
                            </List.Item>
                        )}
                    />
                </Col>
                <Col xs={24} lg={8}>
                    <Card style={{ borderRadius: 12 }}>
                        <Calendar fullscreen={false} dateCellRender={dateCellRender} />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Noticeboard;
