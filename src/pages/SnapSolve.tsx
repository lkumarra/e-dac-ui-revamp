import React, { useState } from 'react';
import { Typography, Card, Button, Upload, Steps, Spin, Alert } from 'antd';
import { Camera, Upload as UploadIcon, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph, Text } = Typography;
const { Dragger } = Upload;

const SnapSolve: React.FC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [analyzing, setAnalyzing] = useState(false);
    const [image, setImage] = useState<string | null>(null);

    const handleUpload = (info: any) => {
        // Simulate upload
        const reader = new FileReader();
        reader.onload = (e) => {
            setImage(e.target?.result as string);
            setStep(1);
            simulateAnalysis();
        };
        reader.readAsDataURL(info.file.originFileObj);
    };

    const simulateAnalysis = () => {
        setAnalyzing(true);
        setTimeout(() => {
            setAnalyzing(false);
            setStep(2);
        }, 3000);
    };

    return (
        <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
            <Button icon={<ArrowLeft size={16} />} onClick={() => navigate('/')} style={{ marginBottom: 24 }}>
                Back to Dashboard
            </Button>

            <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <Title level={2} style={{ color: '#102542', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Camera size={32} style={{ color: '#eb2f96', marginRight: 12 }} />
                    Snap & Solve
                </Title>
                <Paragraph style={{ fontSize: 18, color: '#666' }}>
                    Stuck on a problem? Snap a photo and get instant, step-by-step help.
                </Paragraph>
            </div>

            <Steps
                current={step}
                style={{ marginBottom: 48 }}
                items={[
                    { title: 'Upload', icon: <UploadIcon /> },
                    { title: 'Analyze', icon: analyzing ? <Spin /> : <SparklesIcon /> },
                    { title: 'Solution', icon: <CheckCircle /> }
                ]}
            />

            <Card style={{ borderRadius: 16, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                {step === 0 && (
                    <div style={{ padding: 48, textAlign: 'center' }}>
                        <Dragger
                            customRequest={({ file, onSuccess }) => {
                                setTimeout(() => {
                                    onSuccess?.("ok");
                                    handleUpload({ file: { originFileObj: file } });
                                }, 0);
                            }}
                            showUploadList={false}
                            style={{ padding: 48, background: '#fafafa', border: '2px dashed #d9d9d9', borderRadius: 16 }}
                        >
                            <p className="ant-upload-drag-icon">
                                <Camera size={48} color="#1890ff" />
                            </p>
                            <p className="ant-upload-text" style={{ fontSize: 18, fontWeight: 500 }}>
                                Click or drag file to this area to upload
                            </p>
                            <p className="ant-upload-hint">
                                Support for a single or bulk upload. Strictly prohibit from uploading company data or other band files
                            </p>
                        </Dragger>
                        <div style={{ marginTop: 24 }}>
                            <Button size="large" onClick={() => {
                                // Simulate with a demo image if they don't have one
                                setImage('https://placehold.co/600x400/e6f7ff/1890ff?text=2x+%2B+5+%3D+15');
                                setStep(1);
                                simulateAnalysis();
                            }}>
                                Use Demo Image
                            </Button>
                        </div>
                    </div>
                )}

                {step === 1 && (
                    <div style={{ padding: 48, textAlign: 'center' }}>
                        <div style={{ marginBottom: 24, position: 'relative', display: 'inline-block' }}>
                            <img src={image || ''} alt="Problem" style={{ maxWidth: '100%', borderRadius: 8, maxHeight: 300 }} />
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, right: 0, bottom: 0,
                                background: 'linear-gradient(45deg, rgba(24,144,255,0.2) 0%, rgba(235,47,150,0.2) 100%)',
                                animation: 'pulse 2s infinite'
                            }} />
                        </div>
                        <Title level={4}>Analyzing your problem...</Title>
                        <Paragraph>Our AI is identifying the concepts and working out the steps.</Paragraph>
                        <Spin size="large" />
                    </div>
                )}

                {step === 2 && (
                    <div style={{ padding: 24 }}>
                        <Alert
                            message="Problem Identified: Linear Equation"
                            description="Solve for x: 2x + 5 = 15"
                            type="success"
                            showIcon
                            style={{ marginBottom: 24 }}
                        />

                        <Title level={4}>Step-by-Step Solution:</Title>

                        <div style={{ background: '#f9f9f9', padding: 24, borderRadius: 12 }}>
                            <div style={{ marginBottom: 16, display: 'flex', alignItems: 'flex-start' }}>
                                <div style={{ background: '#1890ff', color: '#fff', width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 12, flexShrink: 0 }}>1</div>
                                <div>
                                    <Text strong>Subtract 5 from both sides.</Text>
                                    <div style={{ fontFamily: 'monospace', background: '#fff', padding: 8, borderRadius: 4, marginTop: 4 }}>
                                        2x + 5 - 5 = 15 - 5<br />
                                        2x = 10
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginBottom: 16, display: 'flex', alignItems: 'flex-start' }}>
                                <div style={{ background: '#1890ff', color: '#fff', width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 12, flexShrink: 0 }}>2</div>
                                <div>
                                    <Text strong>Divide both sides by 2.</Text>
                                    <div style={{ fontFamily: 'monospace', background: '#fff', padding: 8, borderRadius: 4, marginTop: 4 }}>
                                        2x / 2 = 10 / 2<br />
                                        x = 5
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', marginTop: 24, padding: 16, background: '#e6f7ff', borderRadius: 8, border: '1px solid #91d5ff' }}>
                                <CheckCircle color="#52c41a" style={{ marginRight: 12 }} />
                                <Text strong style={{ fontSize: 18 }}>Final Answer: x = 5</Text>
                            </div>
                        </div>

                        <div style={{ marginTop: 24, textAlign: 'center' }}>
                            <Button type="primary" size="large" onClick={() => { setStep(0); setImage(null); }}>
                                Solve Another Problem
                            </Button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
};

const SparklesIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
);

export default SnapSolve;
