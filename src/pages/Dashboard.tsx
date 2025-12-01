import React from 'react';
import { Card, Col, Row, Typography } from 'antd';
import { dashboardItems } from '../data/mockData';
import { Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const Dashboard: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div>
            <Title level={2} style={{ marginBottom: 32, color: '#102542' }}>
                Welcome Back, Shubham!
            </Title>
            <Row gutter={[24, 24]}>
                {dashboardItems.map((item) => {
                    return (
                        <Col xs={24} sm={12} md={8} lg={8} key={item.id}>
                            <Card
                                hoverable
                                style={{
                                    height: '100%',
                                    textAlign: 'center',
                                    border: 'none',
                                    borderRadius: 16,
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                }}
                                bodyStyle={{
                                    padding: 0,
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}
                            >
                                <div
                                    style={{
                                        height: 200,
                                        overflow: 'hidden',
                                        position: 'relative',
                                    }}
                                >
                                    <img
                                        alt={item.title}
                                        src={item.image}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.3s ease',
                                        }}
                                        onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                                        onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                                    />
                                    <div
                                        style={{
                                            position: 'absolute',
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: '40%',
                                            background: `linear-gradient(to top, ${item.color}cc, transparent)`,
                                        }}
                                    />
                                </div>
                                <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <Title level={4} style={{ marginBottom: 8, fontSize: 18, color: '#102542' }}>
                                        {item.title}
                                    </Title>
                                    <Paragraph type="secondary" style={{ marginBottom: 0 }}>{item.description}</Paragraph>
                                </div>
                            </Card>
                        </Col>
                    );
                })}
                <Col xs={24} sm={12} md={8} lg={8}>
                    <Card
                        hoverable
                        onClick={() => navigate('/snap-solve')}
                        style={{
                            height: '100%',
                            textAlign: 'center',
                            border: 'none',
                            borderRadius: 16,
                            overflow: 'hidden',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                        }}
                        bodyStyle={{
                            padding: 24,
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#fff0f6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                            <Camera size={40} color="#eb2f96" />
                        </div>
                        <Title level={4} style={{ marginBottom: 8, fontSize: 18, color: '#102542' }}>
                            Snap & Solve
                        </Title>
                        <Paragraph type="secondary" style={{ marginBottom: 0 }}>Stuck? Snap a photo and get AI help.</Paragraph>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
