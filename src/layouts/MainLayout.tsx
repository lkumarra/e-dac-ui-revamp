import React from 'react';
import { Layout, Menu, Avatar, Dropdown, Typography } from 'antd';
import type { MenuProps } from 'antd';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { User } from 'lucide-react';
import SchoolCopilot from '../components/SchoolCopilot';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const MainLayout: React.FC = () => {
    const location = useLocation();

    const menuItems = [
        {
            key: '/',
            label: <Link to="/">Home</Link>,
        },
        {
            key: '/school',
            label: <Link to="/school">Demo School Ellumine</Link>,
        },
        {
            key: '/learn',
            label: <Link to="/learn">Learn</Link>,
        },
        {
            key: '/noticeboard',
            label: <Link to="/noticeboard">Noticeboard</Link>,
        },
        {
            key: '/post',
            label: <Link to="/post">E-DAC Post</Link>,
        },
        {
            key: '/teacher',
            label: <Link to="/teacher">Teacher Dashboard</Link>,
        },
    ];

    const userMenu: MenuProps['items'] = [
        {
            key: 'profile',
            label: 'Profile',
        },
        {
            key: 'logout',
            label: 'Logout',
        },
    ];



    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header
                style={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    background: '#fff',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    padding: '0 24px',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Title level={4} style={{ margin: 0, color: '#102542', marginRight: 48 }}>
                        E-DAC Demo
                    </Title>
                    <Menu
                        mode="horizontal"
                        selectedKeys={[location.pathname]}
                        items={menuItems}
                        style={{ borderBottom: 'none', minWidth: 300 }}
                    />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <Dropdown menu={{ items: userMenu }} placement="bottomRight">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                            <Avatar style={{ backgroundColor: '#F47920' }} icon={<User size={20} />} />
                            <span style={{ fontWeight: 500 }}>Shubham Rajput</span>
                        </div>
                    </Dropdown>
                </div>
            </Header>
            <Content style={{ padding: '24px', marginTop: 0 }}>
                <div
                    style={{
                        minHeight: 380,
                    }}
                >
                    <Outlet />
                </div>
            </Content>
            <Footer style={{ textAlign: 'center' }}>
                E-DAC Demo ©{new Date().getFullYear()} Created for Assessment
            </Footer>
            <SchoolCopilot />
        </Layout>
    );
};

export default MainLayout;
