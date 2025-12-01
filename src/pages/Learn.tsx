import React from 'react';
import { Typography, Card, Row, Col, Button, Modal, Breadcrumb } from 'antd';
import { ArrowLeft, PlayCircle, ChevronRight, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Flipbook from '../components/Flipbook';
import StudyBuddy from '../components/StudyBuddy';
import { classes, classContent } from '../data/mockData';
import type { Subject, Chapter } from '../data/mockData';

const { Title, Paragraph } = Typography;

const Learn: React.FC = () => {
    const navigate = useNavigate();
    const [selectedClass, setSelectedClass] = React.useState<string | null>(null);
    const [selectedSubject, setSelectedSubject] = React.useState<Subject | null>(null);
    const [selectedChapter, setSelectedChapter] = React.useState<Chapter | null>(null);
    const [showVideo, setShowVideo] = React.useState(false);
    const [showDiagnosticModal, setShowDiagnosticModal] = React.useState(false);
    const [learningPath, setLearningPath] = React.useState<'recovery' | 'challenge' | null>(null);

    const handleClassClick = (id: string) => {
        setSelectedClass(id);
        setSelectedSubject(null);
        setSelectedChapter(null);
    };

    const handleSubjectClick = (subject: Subject) => {
        setSelectedSubject(subject);
        setSelectedChapter(null);
    };

    const handleChapterClick = (chapter: Chapter) => {
        setSelectedChapter(chapter);
    };

    const resetSelection = () => {
        setSelectedClass(null);
        setSelectedSubject(null);
        setSelectedChapter(null);
    };

    const goBackToSubjects = () => {
        setSelectedSubject(null);
        setSelectedChapter(null);
    };

    const goBackToChapters = () => {
        setSelectedChapter(null);
    };

    return (
        <div style={{ padding: '20px' }}>
            {/* Breadcrumbs for navigation */}
            <div style={{ marginBottom: 24 }}>
                <Breadcrumb>
                    <Breadcrumb.Item onClick={resetSelection} style={{ cursor: 'pointer' }}>Classes</Breadcrumb.Item>
                    {selectedClass && (
                        <Breadcrumb.Item onClick={goBackToSubjects} style={{ cursor: 'pointer' }}>
                            Class {selectedClass}
                        </Breadcrumb.Item>
                    )}
                    {selectedSubject && (
                        <Breadcrumb.Item onClick={goBackToChapters} style={{ cursor: 'pointer' }}>
                            {selectedSubject.title}
                        </Breadcrumb.Item>
                    )}
                    {selectedChapter && <Breadcrumb.Item>{selectedChapter.title}</Breadcrumb.Item>}
                </Breadcrumb>
            </div>

            {/* View 1: Class Selection */}
            {!selectedClass && (
                <div>
                    <Title level={2} style={{ marginBottom: 32, textAlign: 'center', color: '#102542' }}>
                        Select Your Class
                    </Title>
                    <Row gutter={[24, 24]} justify="center">
                        {classes.map((cls) => (
                            <Col key={cls.id} xs={12} sm={8} md={6} lg={4}>
                                <div
                                    onClick={() => handleClassClick(cls.id)}
                                    style={{
                                        height: 180,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        background: `linear-gradient(135deg, ${cls.color} 0%, ${cls.color}dd 100%)`,
                                        borderRadius: 24,
                                        boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                                        e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
                                    }}
                                >
                                    {/* Decorative circle */}
                                    <div style={{
                                        position: 'absolute',
                                        top: -20,
                                        right: -20,
                                        width: 80,
                                        height: 80,
                                        borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.2)'
                                    }} />

                                    <div style={{
                                        fontSize: 56,
                                        fontWeight: 'bold',
                                        color: 'rgba(255,255,255,0.95)',
                                        marginBottom: 8,
                                        lineHeight: 1,
                                        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                    }}>
                                        {cls.id}
                                    </div>
                                    <div style={{
                                        color: '#fff',
                                        fontSize: 18,
                                        fontWeight: 600,
                                        letterSpacing: '0.5px'
                                    }}>
                                        {cls.name}
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </div>
            )}

            {/* View 2: Subject Selection */}
            {selectedClass && !selectedSubject && (
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
                        <Button icon={<ArrowLeft size={16} />} onClick={resetSelection} style={{ marginRight: 16 }} />
                        <Title level={2} style={{ margin: 0 }}>Subjects for Class {selectedClass}</Title>
                    </div>
                    <Row gutter={[24, 24]}>
                        {classContent[selectedClass]?.map((subject) => (
                            <Col xs={24} sm={12} md={8} lg={6} key={subject.id}>
                                <Card
                                    hoverable
                                    onClick={() => handleSubjectClick(subject)}
                                    cover={<img alt={subject.title} src={subject.cover} style={{ height: 200, objectFit: 'cover' }} />}
                                    style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                                >
                                    <Card.Meta
                                        title={<div style={{ fontSize: 18, fontWeight: 'bold' }}>{subject.title}</div>}
                                        description={`${subject.chapters.length} Chapters`}
                                    />
                                </Card>
                            </Col>
                        )) || <div style={{ padding: 20 }}>No subjects found for this class.</div>}
                    </Row>
                </div>
            )}

            {/* View 3: Chapter Selection */}
            {selectedSubject && !selectedChapter && (
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <Button icon={<ArrowLeft size={16} />} onClick={goBackToSubjects} style={{ marginRight: 16 }} />
                            <Title level={2} style={{ margin: 0 }}>{selectedSubject.title} - Chapters</Title>
                        </div>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <Button
                                icon={<Camera size={16} />}
                                onClick={() => navigate('/snap-solve')}
                            >
                                Snap & Solve
                            </Button>
                            <Button
                                type="primary"
                                style={{ background: '#722ed1', borderColor: '#722ed1' }}
                                onClick={() => setShowDiagnosticModal(true)}
                            >
                                Take Diagnostic Assessment
                            </Button>
                        </div>
                    </div>

                    {/* Adaptive Learning Banner */}
                    {learningPath === 'recovery' && (
                        <div style={{ background: '#fff1f0', border: '1px solid #ffa39e', padding: '16px 24px', borderRadius: 12, marginBottom: 24, display: 'flex', alignItems: 'center' }}>
                            <div style={{ fontSize: 24, marginRight: 16 }}>🛡️</div>
                            <div>
                                <Title level={4} style={{ margin: 0, color: '#cf1322' }}>Personalized Recovery Plan</Title>
                                <Paragraph style={{ margin: 0 }}>We noticed you might need a refresher. We've highlighted the foundational chapters for you.</Paragraph>
                            </div>
                        </div>
                    )}
                    {learningPath === 'challenge' && (
                        <div style={{ background: '#f6ffed', border: '1px solid #b7eb8f', padding: '16px 24px', borderRadius: 12, marginBottom: 24, display: 'flex', alignItems: 'center' }}>
                            <div style={{ fontSize: 24, marginRight: 16 }}>🚀</div>
                            <div>
                                <Title level={4} style={{ margin: 0, color: '#389e0d' }}>Challenge Path Activated</Title>
                                <Paragraph style={{ margin: 0 }}>Great job! We've unlocked advanced content to help you push your limits.</Paragraph>
                            </div>
                        </div>
                    )}

                    <Row gutter={[16, 16]}>
                        {selectedSubject.chapters.map((chapter, index) => {
                            // Simple recommendation logic for demo
                            const isRecommended =
                                (learningPath === 'recovery' && index === 0) || // Recommend first chapter for recovery
                                (learningPath === 'challenge' && index === 1);  // Recommend second chapter for challenge

                            return (
                                <Col xs={24} key={chapter.id}>
                                    <Card
                                        hoverable
                                        onClick={() => handleChapterClick(chapter)}
                                        style={{
                                            borderRadius: 12,
                                            border: isRecommended ? '2px solid #1890ff' : '1px solid #f0f0f0',
                                            background: isRecommended ? '#e6f7ff' : '#fff'
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                                    <Title level={4} style={{ margin: 0 }}>{chapter.title}</Title>
                                                    {isRecommended && (
                                                        <span style={{
                                                            marginLeft: 12,
                                                            background: '#1890ff',
                                                            color: '#fff',
                                                            padding: '2px 8px',
                                                            borderRadius: 12,
                                                            fontSize: 12,
                                                            fontWeight: 'bold'
                                                        }}>
                                                            RECOMMENDED
                                                        </span>
                                                    )}
                                                </div>
                                                <Paragraph style={{ margin: 0, color: '#666' }}>{chapter.description}</Paragraph>
                                            </div>
                                            <ChevronRight color="#ccc" />
                                        </div>
                                    </Card>
                                </Col>
                            );
                        })}
                    </Row>

                    {/* Diagnostic Modal */}
                    <Modal
                        title="Diagnostic Assessment Simulation"
                        open={showDiagnosticModal}
                        onCancel={() => setShowDiagnosticModal(false)}
                        footer={null}
                    >
                        <Paragraph>Simulate a quiz result to see how the learning path adapts:</Paragraph>
                        <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
                            <Button
                                block
                                size="large"
                                style={{ height: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', borderColor: '#ffa39e', color: '#cf1322', background: '#fff1f0' }}
                                onClick={() => {
                                    setLearningPath('recovery');
                                    setShowDiagnosticModal(false);
                                }}
                            >
                                <span style={{ fontSize: 18, fontWeight: 'bold' }}>Score: 40%</span>
                                <span style={{ fontSize: 12 }}>Needs Improvement</span>
                            </Button>
                            <Button
                                block
                                size="large"
                                style={{ height: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', borderColor: '#b7eb8f', color: '#389e0d', background: '#f6ffed' }}
                                onClick={() => {
                                    setLearningPath('challenge');
                                    setShowDiagnosticModal(false);
                                }}
                            >
                                <span style={{ fontSize: 18, fontWeight: 'bold' }}>Score: 90%</span>
                                <span style={{ fontSize: 12 }}>Mastery</span>
                            </Button>
                        </div>
                    </Modal>
                </div>
            )}

            {/* View 4: Content View (Flipbook + Video) */}
            {selectedChapter && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <Button icon={<ArrowLeft size={16} />} onClick={goBackToChapters} style={{ marginRight: 16 }} />
                            <Title level={3} style={{ margin: 0 }}>{selectedChapter.title}</Title>
                        </div>
                        <Button
                            type="primary"
                            icon={<PlayCircle size={16} />}
                            onClick={() => setShowVideo(true)}
                            size="large"
                            style={{ borderRadius: 24 }}
                        >
                            Watch Video
                        </Button>
                    </div>

                    <div style={{ height: '70vh', background: '#f0f2f5', borderRadius: 16, padding: 20 }}>
                        <Flipbook pages={selectedChapter.flipbookContent} width={450} height={600} />
                    </div>

                    {/* Video Modal */}
                    <Modal
                        title={selectedChapter.title}
                        open={showVideo}
                        onCancel={() => setShowVideo(false)}
                        footer={null}
                        width={800}
                        destroyOnClose
                    >
                        <div style={{ position: 'relative', paddingTop: '56.25%' }}>
                            <iframe
                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                src={selectedChapter.videoUrl}
                                title="Video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </Modal>

                    {/* AI Study Buddy */}
                    <StudyBuddy />
                </div>
            )}
        </div>
    );
};

export default Learn;
