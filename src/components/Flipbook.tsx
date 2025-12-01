import React, { forwardRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Typography, Button } from 'antd';

const { Title, Paragraph } = Typography;

interface FlipbookProps {
    pages: {
        content?: string | React.ReactNode;
        type: 'image' | 'text';
        title?: string;
        body?: string;
    }[];
    width?: number;
    height?: number;
}

const Page = forwardRef<HTMLDivElement, any>((props, ref) => {
    return (
        <div className="demoPage" ref={ref} style={{
            padding: 20,
            backgroundColor: '#fdfaf7',
            border: '1px solid #e8e8e8',
            boxShadow: 'inset 20px 0 50px rgba(0,0,0,0.05), 0 0 10px rgba(0,0,0,0.1)', // Spine shadow and depth
            height: '100%',
            overflow: 'hidden',
            position: 'relative'
        }}>
            {props.children}
            <div style={{ position: 'absolute', bottom: 10, right: 10, fontSize: 12, color: '#aaa' }}>
                {props.number}
            </div>
        </div>
    );
});

const Flipbook: React.FC<FlipbookProps> = ({ pages, width = 400, height = 500 }) => {
    const [dimensions, setDimensions] = React.useState({ width, height });

    React.useEffect(() => {
        const handleResize = () => {
            const windowWidth = window.innerWidth;
            const isMobile = windowWidth < 768;

            if (isMobile) {
                // Calculate width to fit screen with some padding
                const newWidth = Math.min(width, windowWidth - 40);
                // Maintain aspect ratio or adjust height
                const newHeight = (newWidth / width) * height;
                setDimensions({ width: newWidth, height: newHeight });
            } else {
                setDimensions({ width, height });
            }
        };

        handleResize(); // Initial calculation
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [width, height]);

    const [isSpeaking, setIsSpeaking] = React.useState(false);

    const handleReadAloud = (text: string) => {
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
    };

    // Stop speaking when unmounting
    React.useEffect(() => {
        return () => {
            window.speechSynthesis.cancel();
        };
    }, []);

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            width: '100%',
            overflow: 'hidden', // Prevent scrolling
            background: '#333',
            borderRadius: 12,
            position: 'relative'
        }}>
            {/* @ts-ignore */}
            <HTMLFlipBook width={dimensions.width} height={dimensions.height} showCover={true} maxShadowOpacity={0.5}>
                {pages.map((page, index) => (
                    <Page number={index + 1} key={index}>
                        {page.type === 'image' ? (
                            <img
                                src={page.content as string}
                                alt={`Page ${index + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                            />
                        ) : (
                            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 20, textAlign: 'center', position: 'relative' }}>
                                {/* @ts-ignore */}
                                {page.title && <Title level={4} style={{ fontSize: dimensions.width < 300 ? 16 : 20 }}>{page.title}</Title>}
                                {/* @ts-ignore */}
                                {page.body && <Paragraph style={{ fontSize: dimensions.width < 300 ? 12 : 14 }}>{page.body}</Paragraph>}
                                {/* Fallback for simple string content */}
                                {typeof page.content === 'string' && <Paragraph style={{ fontSize: dimensions.width < 300 ? 12 : 14 }}>{page.content}</Paragraph>}

                                {(page.body || typeof page.content === 'string') && (
                                    <div style={{ marginTop: 16 }}>
                                        <Button
                                            type="dashed"
                                            size="small"
                                            onClick={() => handleReadAloud(page.body || page.content as string)}
                                        >
                                            {isSpeaking ? 'Stop Reading' : 'Read Aloud'}
                                        </Button>
                                    </div>
                                )}
                            </div>
                        )}
                    </Page>
                ))}
            </HTMLFlipBook>
        </div>
    );
};

export default Flipbook;
