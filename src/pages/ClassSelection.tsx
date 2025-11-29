import React, { useState } from 'react';
import { Typography, Row, Col, Card } from 'antd';
import { classes } from '../data/mockData';
import { Check } from 'lucide-react';

const { Title, Paragraph } = Typography;

const ClassSelection: React.FC = () => {
    const [selectedClass, setSelectedClass] = useState<string | null>(null);

    return (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <Title level={2} style={{ color: '#102542' }}>
                    Select Your Class
                </Title>
                <Paragraph style={{ fontSize: 16 }}>
                    Choose your grade level to access relevant study materials.
                </Paragraph>
            </div>

            <Row gutter={[16, 16]} justify="center">
                {classes.map((cls) => (
                    <Col key={cls.id}>
                        <Card
                            hoverable
                            onClick={() => setSelectedClass(cls.id)}
                            style={{
                                width: 120,
                                height: 120,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                textAlign: 'center',
                                cursor: 'pointer',
                                border: selectedClass === cls.id ? `2px solid ${cls.color}` : '1px solid #f0f0f0',
                                backgroundColor: selectedClass === cls.id ? `${cls.color}10` : '#fff',
                                transition: 'all 0.3s ease',
                            }}
                            bodyStyle={{ padding: 12 }}
                        >
                            <div style={{ position: 'relative' }}>
                                <Title level={4} style={{ margin: 0, color: cls.color }}>
                                    {cls.name}
                                </Title>
                                {selectedClass === cls.id && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: -40,
                                            right: -40,
                                            backgroundColor: cls.color,
                                            borderRadius: '50%',
                                            width: 24,
                                            height: 24,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        <Check size={14} color="#fff" />
                                    </div>
                                )}
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default ClassSelection;
