// Icons are used in Dashboard.tsx dynamically, but we store string names here.
// import { BookOpen, LayoutDashboard, MessageSquare, Users } from 'lucide-react';

// Dashboard Images
import contentHomeImg from '../assets/dashboard/content_home_dashboard_1764597919235.png';
import quizDashboardImg from '../assets/dashboard/quiz_dashboard_dashboard_1764597937002.png';
import schoolIllumineImg from '../assets/dashboard/school_illumine_dashboard_1764597952877.png';
import edacExaminatorImg from '../assets/dashboard/edac_examinator_dashboard_1764597982844.png';
import wallsThatSpeakImg from '../assets/dashboard/walls_that_speak_dashboard_1764598000782.png';
import parentingImg from '../assets/dashboard/parenting_dashboard_1764598019861.png';

// Subject Images
import mathCoverImg from '../assets/subjects/mathematics_cover_1764598884857.png';

export const dashboardItems = [
    {
        id: '1',
        title: 'Content Home',
        description: 'Access your learning materials',
        icon: 'BookOpen',
        color: '#F47920', // Orange
        image: contentHomeImg
    },
    {
        id: '2',
        title: 'Quiz Dashboard',
        description: 'Gamified assessments',
        icon: 'LayoutDashboard',
        color: '#102542', // Navy
        image: quizDashboardImg
    },
    {
        id: '3',
        title: 'Demo School Ellumine',
        description: 'School activities and updates',
        icon: 'School', // Lucide icon
        color: '#52c41a', // Green
        image: schoolIllumineImg
    },
    {
        id: '4',
        title: 'E-DAC Examinator',
        description: 'Examination portal',
        icon: 'FileCheck', // Lucide icon
        color: '#1890ff', // Blue
        image: edacExaminatorImg
    },
    {
        id: '5',
        title: 'Walls That Speak',
        description: 'Interactive learning environment',
        icon: 'MessageSquare',
        color: '#722ed1', // Purple
        image: wallsThatSpeakImg
    },
    {
        id: '6',
        title: 'Parenting',
        description: 'Young Children in This Millennium',
        icon: 'Users',
        color: '#eb2f96', // Pink
        image: parentingImg
    },
];

export const classes = [
    { id: '1', name: 'Class 1', color: '#FF6B6B' },
    { id: '2', name: 'Class 2', color: '#4ECDC4' },
    { id: '3', name: 'Class 3', color: '#45B7D1' },
    { id: '4', name: 'Class 4', color: '#96CEB4' },
    { id: '5', name: 'Class 5', color: '#FFEEAD' },
    { id: '6', name: 'Class 6', color: '#D4A5A5' },
    { id: '7', name: 'Class 7', color: '#9B59B6' },
    { id: '8', name: 'Class 8', color: '#3498DB' },
];

export interface Chapter {
    id: string;
    title: string;
    description: string;
    videoUrl: string;
    flipbookContent: { type: 'image' | 'text'; content?: string; title?: string; body?: string }[];
}

export interface Subject {
    id: string;
    title: string;
    cover: string;
    chapters: Chapter[];
}

export const classContent: Record<string, Subject[]> = {
    '1': [
        {
            id: 'math',
            title: 'Mathematics',
            cover: mathCoverImg,
            chapters: [
                {
                    id: 'c1-m-ch1',
                    title: 'Chapter 1: Numbers 1-10',
                    description: 'Introduction to counting and numbers.',
                    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                    flipbookContent: [
                        { type: 'image', content: mathCoverImg },
                        { type: 'text', title: 'Chapter 1: Numbers', body: "Let's learn to count from 1 to 10!" },
                        { type: 'image', content: 'https://placehold.co/400x500/e6f7ff/102542?text=1+Apple' },
                        { type: 'text', title: 'Counting Objects', body: 'Count the apples on the left page.' },
                    ]
                },
                {
                    id: 'c1-m-ch2',
                    title: 'Chapter 2: Shapes',
                    description: 'Learning about circle, square, and triangle.',
                    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                    flipbookContent: [
                        { type: 'text', title: 'Chapter 2: Shapes', body: 'The world is full of shapes.' },
                        { type: 'image', content: 'https://placehold.co/400x500/fff7e6/fa8c16?text=Shapes' },
                    ]
                }
            ]
        },
        {
            id: 'eng',
            title: 'English',
            cover: 'https://placehold.co/300x400/eb2f96/FFF?text=English',
            chapters: [
                {
                    id: 'c1-e-ch1',
                    title: 'Chapter 1: The Alphabet',
                    description: 'Learning A to Z.',
                    videoUrl: 'https://www.youtube.com/embed/l482TcbSXpI',
                    flipbookContent: [
                        { type: 'image', content: 'https://placehold.co/300x400/eb2f96/FFF?text=English' },
                        { type: 'text', title: 'Chapter 1: The Alphabet', body: 'A is for Apple, B is for Ball.' },
                    ]
                }
            ]
        }
    ],
    '5': [
        {
            id: 'math',
            title: 'Mathematics',
            cover: mathCoverImg,
            chapters: [
                {
                    id: 'c5-m-ch1',
                    title: 'Chapter 1: Fractions',
                    description: 'Understanding parts of a whole.',
                    videoUrl: 'https://www.youtube.com/embed/NybHckSEQBI',
                    flipbookContent: [
                        { type: 'image', content: mathCoverImg },
                        { type: 'text', title: 'Chapter 1: Fractions', body: 'A fraction represents a part of a whole.' },
                        { type: 'image', content: 'https://placehold.co/400x500/e6f7ff/1890ff?text=Pie+Chart' },
                    ]
                }
            ]
        },
        {
            id: 'sci',
            title: 'Science',
            cover: 'https://placehold.co/300x400/52c41a/FFF?text=Science',
            chapters: [
                {
                    id: 'c5-s-ch1',
                    title: 'Chapter 1: Plants',
                    description: 'Photosynthesis and plant life.',
                    videoUrl: 'https://www.youtube.com/embed/x7dW2rGZSIp',
                    flipbookContent: [
                        { type: 'image', content: 'https://placehold.co/300x400/52c41a/FFF?text=Science' },
                        { type: 'text', title: 'Chapter 1: Plants', body: 'Plants make their own food.' },
                    ]
                }
            ]
        },
        {
            id: 'ss',
            title: 'Social Studies',
            cover: 'https://placehold.co/300x400/fa8c16/FFF?text=Social+Studies',
            chapters: [
                {
                    id: 'c5-ss-ch1',
                    title: 'Chapter 1: Our Earth',
                    description: 'Continents and Oceans.',
                    videoUrl: 'https://www.youtube.com/embed/H2_gcI66x4l',
                    flipbookContent: [
                        { type: 'image', content: 'https://placehold.co/300x400/fa8c16/FFF?text=Social+Studies' },
                        { type: 'text', title: 'Chapter 1: Our Earth', body: 'The Earth has 7 continents.' },
                    ]
                }
            ]
        }
    ]
};
