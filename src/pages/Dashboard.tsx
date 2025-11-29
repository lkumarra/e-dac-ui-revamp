import React from 'react';
import { Card, Col, Row, Typography } from 'antd';
import { dashboardItems } from '../data/mockData';
import * as LucideIcons from 'lucide-react';

const { Title, Paragraph } = Typography;

const Dashboard: React.FC = () => {
    return (
        <div>
            <Title level={2} style={{ marginBottom: 32, color: '#102542' }}>
                Welcome Back, Shubham!
            </Title>
            <Row gutter={[24, 24]}>
                {dashboardItems.map((item) => {
                    // Dynamically get the icon component
                    const IconComponent = (LucideIcons as any)[item.icon];

                    return (
                        <Col xs={24} sm={12} md={8} lg={8} key={item.id}>
                            <Card
                                hoverable
                                style={{
                                    height: '100%',
                                    textAlign: 'center',
                                    borderTop: `4px solid ${item.color}`,
                                }}
                                bodyStyle={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: 32,
                                    minHeight: 200,
                                }}
                            >
                                <div
                                    style={{
                                        backgroundColor: `${item.color}20`, // 20% opacity
                                        padding: 20,
                                        borderRadius: '50%',
                                        marginBottom: 20,
                                    }}
                                >
                                    {IconComponent ? <IconComponent size={40} color={item.color} /> : null}
                                </div>
                                <Title level={4} style={{ marginBottom: 8, fontSize: 18 }}>
                                    {item.title}
                                </Title>
                                <Paragraph type="secondary" style={{ marginBottom: 0 }}>{item.description}</Paragraph>
                            </Card>
                        </Col>
                    );
                })}
            </Row>
        </div>
    );
};

export default Dashboard;
