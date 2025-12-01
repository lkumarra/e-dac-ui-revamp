import React from 'react';
import { Typography, Card, Row, Col, Button, Modal, Breadcrumb } from 'antd';
import { PlayCircle, ChevronRight, ArrowLeft } from 'lucide-react';
import Flipbook from '../components/Flipbook';
import { classes, classContent } from '../data/mockData';
import type { Subject, Chapter } from '../data/mockData';

const { Title, Paragraph } = Typography;

const Learn: React.FC = () => {
    const [selectedClass, setSelectedClass] = React.useState<string | null>(null);
    const [selectedSubject, setSelectedSubject] = React.useState<Subject | null>(null);
    const [selectedChapter, setSelectedChapter] = React.useState<Chapter | null>(null);
    const [showVideo, setShowVideo] = React.useState(false);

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
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
                        <Button icon={<ArrowLeft size={16} />} onClick={goBackToSubjects} style={{ marginRight: 16 }} />
                        <Title level={2} style={{ margin: 0 }}>{selectedSubject.title} - Chapters</Title>
                    </div>
                    <Row gutter={[16, 16]}>
                        {selectedSubject.chapters.map((chapter) => (
                            <Col xs={24} key={chapter.id}>
                                <Card
                                    hoverable
                                    onClick={() => handleChapterClick(chapter)}
                                    style={{ borderRadius: 12 }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <Title level={4} style={{ margin: 0 }}>{chapter.title}</Title>
                                            <Paragraph style={{ margin: 0, color: '#666' }}>{chapter.description}</Paragraph>
                                        </div>
                                        <ChevronRight color="#ccc" />
                                    </div>
                                </Card>
                            </Col>
                        ))}
                    </Row>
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
                </div>
            )}
        </div>
    );
};

export default Learn;
