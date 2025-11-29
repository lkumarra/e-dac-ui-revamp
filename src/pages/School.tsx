import React from 'react';
import { Typography, Card, Row, Col, Avatar, Tag, Divider } from 'antd';
import { School, MapPin, Phone, Mail, Globe } from 'lucide-react';

const { Title, Paragraph } = Typography;

const SchoolPage: React.FC = () => {
    return (
        <div>
            <div
                style={{
                    background: 'linear-gradient(135deg, #102542 0%, #2c5282 100%)',
                    padding: '48px 24px',
                    borderRadius: '16px 16px 0 0',
                    color: '#fff',
                    marginBottom: 24,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                }}
            >
                <Avatar
                    size={100}
                    icon={<School size={50} />}
                    style={{ backgroundColor: '#fff', color: '#102542' }}
                />
                <div>
                    <Title level={2} style={{ color: '#fff', margin: 0 }}>
                        Demo School Ellumine
                    </Title>
                    <Paragraph style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 8 }}>
                        Empowering minds, shaping futures.
                    </Paragraph>
                    <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                        <Tag color="#F47920" style={{ padding: '4px 12px', fontSize: 14 }}>
                            CBSE Affiliated
                        </Tag>
                        <Tag color="#52c41a" style={{ padding: '4px 12px', fontSize: 14 }}>
                            Est. 1995
                        </Tag>
                    </div>
                </div>
            </div>

            <Row gutter={[24, 24]}>
                <Col xs={24} md={16}>
                    <Card title="About Our School" bordered={false} style={{ borderRadius: 12, height: '100%' }}>
                        <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
                            Demo School Ellumine is committed to providing a holistic education that fosters intellectual,
                            emotional, and social growth. Our state-of-the-art facilities and dedicated faculty ensure
                            that every student receives the best possible learning experience. We believe in nurturing
                            creativity, critical thinking, and a lifelong love for learning.
                        </Paragraph>
                        <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
                            Our curriculum is designed to challenge students while providing them with the support they
                            need to succeed. From advanced sciences to the arts, we offer a wide range of programs
                            tailored to diverse interests and abilities.
                        </Paragraph>

                        <Divider />

                        <Title level={4}>Principal's Message</Title>
                        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                            <Avatar size={64} src="https://api.dicebear.com/7.x/avataaars/svg?seed=Principal" />
                            <div>
                                <Paragraph style={{ fontStyle: 'italic', color: '#666' }}>
                                    "Education is not just about filling a pail, but the lighting of a fire. We strive to ignite that fire in every student."
                                </Paragraph>
                                <Title level={5} style={{ margin: 0 }}>Dr. Sarah Johnson</Title>
                                <span style={{ color: '#888' }}>Principal</span>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} md={8}>
                    <Card title="Contact Information" bordered={false} style={{ borderRadius: 12, marginBottom: 24 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <MapPin color="#F47920" />
                                <span>123 Education Lane, Knowledge City, State, 12345</span>
                            </div>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <Phone color="#F47920" />
                                <span>+91 98765 43210</span>
                            </div>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <Mail color="#F47920" />
                                <span>info@demoschool.com</span>
                            </div>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <Globe color="#F47920" />
                                <span>www.demoschool.com</span>
                            </div>
                        </div>
                    </Card>

                    <Card title="Upcoming Events" bordered={false} style={{ borderRadius: 12 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                <div style={{ background: '#e6f7ff', padding: 8, borderRadius: 8, textAlign: 'center', minWidth: 50 }}>
                                    <div style={{ fontWeight: 'bold', color: '#1890ff' }}>15</div>
                                    <div style={{ fontSize: 12, color: '#1890ff' }}>DEC</div>
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600 }}>Annual Sports Day</div>
                                    <div style={{ fontSize: 12, color: '#888' }}>9:00 AM - 4:00 PM</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                <div style={{ background: '#fff7e6', padding: 8, borderRadius: 8, textAlign: 'center', minWidth: 50 }}>
                                    <div style={{ fontWeight: 'bold', color: '#fa8c16' }}>22</div>
                                    <div style={{ fontSize: 12, color: '#fa8c16' }}>DEC</div>
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600 }}>Science Exhibition</div>
                                    <div style={{ fontSize: 12, color: '#888' }}>10:00 AM - 2:00 PM</div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default SchoolPage;
