import React from 'react';
import { Typography, Row, Col, Form, Input, Button, Card } from 'antd';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const ContactUs: React.FC = () => {
    const [form] = Form.useForm();

    const onFinish = (values: any) => {
        console.log('Received values of form: ', values);
    };

    return (
        <div>
            <Title level={2} style={{ textAlign: 'center', marginBottom: 48, color: '#102542' }}>
                Get in Touch
            </Title>

            <Row gutter={48}>
                <Col xs={24} md={12}>
                    <Card bordered={false} style={{ height: '100%', background: 'transparent', boxShadow: 'none' }}>
                        <Title level={3} style={{ color: '#F47920' }}>Contact Information</Title>
                        <Paragraph style={{ fontSize: 16, marginBottom: 32 }}>
                            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </Paragraph>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <div style={{ background: '#fff', padding: 12, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                                    <Mail color="#102542" />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, color: '#8c8c8c' }}>Email</div>
                                    <div style={{ fontSize: 16, fontWeight: 500 }}>support@e-dac.com</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <div style={{ background: '#fff', padding: 12, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                                    <Phone color="#102542" />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, color: '#8c8c8c' }}>Phone</div>
                                    <div style={{ fontSize: 16, fontWeight: 500 }}>+1 (555) 123-4567</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <div style={{ background: '#fff', padding: 12, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                                    <MapPin color="#102542" />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, color: '#8c8c8c' }}>Address</div>
                                    <div style={{ fontSize: 16, fontWeight: 500 }}>123 Education Lane, Tech City</div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>

                <Col xs={24} md={12}>
                    <Card style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}
                            size="large"
                        >
                            <Form.Item
                                name="name"
                                label="Full Name"
                                rules={[{ required: true, message: 'Please input your name!' }]}
                            >
                                <Input placeholder="John Doe" />
                            </Form.Item>

                            <Form.Item
                                name="email"
                                label="Email Address"
                                rules={[
                                    { required: true, message: 'Please input your email!' },
                                    { type: 'email', message: 'Please enter a valid email!' }
                                ]}
                            >
                                <Input placeholder="john@example.com" />
                            </Form.Item>

                            <Form.Item
                                name="message"
                                label="Message"
                                rules={[{ required: true, message: 'Please input your message!' }]}
                            >
                                <TextArea rows={4} placeholder="How can we help you?" />
                            </Form.Item>

                            <Form.Item>
                                <Button type="primary" htmlType="submit" block icon={<Send size={16} />}>
                                    Send Message
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ContactUs;
