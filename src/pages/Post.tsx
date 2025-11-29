import React, { useState } from 'react';
import { Typography, Card, Avatar, Button, Input, List, Space, Divider, Empty, Row, Col } from 'antd';
import { User, Heart, MessageCircle, Share2, Send, Image as ImageIcon } from 'lucide-react';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const Post: React.FC = () => {
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: 'Demo School Ellumine',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=School',
            time: '2 hours ago',
            content: 'We are thrilled to announce that our students have won the Inter-School Science Quiz Competition! Congratulations to the team for their hard work and dedication.',
            image: 'https://placehold.co/600x300/102542/FFF?text=Science+Quiz+Winners',
            likes: 24,
            comments: 5,
        },
        {
            id: 2,
            author: 'Mrs. Sharma (Science Teacher)',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher',
            time: '5 hours ago',
            content: 'Reminder: The science project submission deadline is this Friday. Please ensure all projects are labeled correctly.',
            likes: 12,
            comments: 2,
        },
    ]);

    const [newPost, setNewPost] = useState('');

    const handlePost = () => {
        if (!newPost.trim()) return;

        const post = {
            id: Date.now(),
            author: 'Shubham Rajput',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shubham',
            time: 'Just now',
            content: newPost,
            likes: 0,
            comments: 0,
        };

        setPosts([post, ...posts]);
        setNewPost('');
    };

    return (
        <div>
            <div style={{ marginBottom: 24 }}>
                <Title level={2} style={{ color: '#102542' }}>E-DAC Post</Title>
                <Paragraph style={{ color: '#888' }}>Share your thoughts and stay connected.</Paragraph>
            </div>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                    <Card style={{ borderRadius: 12, marginBottom: 24 }}>
                        <div style={{ display: 'flex', gap: 16 }}>
                            <Avatar size={48} icon={<User />} style={{ backgroundColor: '#F47920' }} />
                            <div style={{ flex: 1 }}>
                                <TextArea
                                    placeholder="What's on your mind?"
                                    autoSize={{ minRows: 3, maxRows: 6 }}
                                    value={newPost}
                                    onChange={(e) => setNewPost(e.target.value)}
                                    style={{ borderRadius: 8, marginBottom: 12 }}
                                />
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Space>
                                        <Button icon={<ImageIcon size={16} />}>Photo</Button>
                                    </Space>
                                    <Button type="primary" icon={<Send size={16} />} onClick={handlePost}>
                                        Post
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <List
                        itemLayout="vertical"
                        dataSource={posts}
                        renderItem={(item) => (
                            <Card style={{ borderRadius: 12, marginBottom: 24 }}>
                                <Card.Meta
                                    avatar={<Avatar src={item.avatar} size={48} />}
                                    title={
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <Text strong>{item.author}</Text>
                                            <Text type="secondary" style={{ fontSize: 12 }}>{item.time}</Text>
                                        </div>
                                    }
                                />
                                <div style={{ marginTop: 16, marginBottom: 16 }}>
                                    <Paragraph style={{ fontSize: 16 }}>{item.content}</Paragraph>
                                    {item.image && (
                                        <img
                                            src={item.image}
                                            alt="Post content"
                                            style={{ width: '100%', borderRadius: 8, marginTop: 8 }}
                                        />
                                    )}
                                </div>
                                <Divider style={{ margin: '12px 0' }} />
                                <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                                    <Button type="text" icon={<Heart size={18} />}>Like ({item.likes})</Button>
                                    <Button type="text" icon={<MessageCircle size={18} />}>Comment ({item.comments})</Button>
                                    <Button type="text" icon={<Share2 size={18} />}>Share</Button>
                                </div>
                            </Card>
                        )}
                    />
                    {posts.length === 0 && <Empty description="No posts to display" />}
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Trending Topics" style={{ borderRadius: 12, marginBottom: 24 }}>
                        <List
                            size="small"
                            dataSource={['#ScienceFair2024', '#AnnualSportsDay', '#MathOlympiad', '#ArtExhibition', '#StudentCouncil']}
                            renderItem={(item) => <List.Item><a href="#">{item}</a></List.Item>}
                        />
                    </Card>
                    <Card title="Upcoming Events" style={{ borderRadius: 12 }}>
                        <List
                            size="small"
                            dataSource={[
                                { title: 'Science Fair', date: 'Dec 15' },
                                { title: 'Winter Break', date: 'Dec 25' },
                                { title: 'Parent-Teacher Meeting', date: 'Jan 10' },
                            ]}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        title={item.title}
                                        description={item.date}
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Post;
