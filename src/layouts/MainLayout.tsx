import React, { useState } from 'react';
import { Layout, Menu, Avatar, Dropdown, Typography, Drawer, Button, Grid } from 'antd';
import type { MenuProps } from 'antd';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { User, Menu as MenuIcon } from 'lucide-react';
import SchoolCopilot from '../components/SchoolCopilot';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;
const { useBreakpoint } = Grid;

const MainLayout: React.FC = () => {
    const location = useLocation();
    const screens = useBreakpoint();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const menuItems = [
        {
            key: '/',
            label: <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>,
        },
        {
            key: '/school',
            label: <Link to="/school" onClick={() => setMobileMenuOpen(false)}>Demo School Ellumine</Link>,
        },
        {
            key: '/learn',
            label: <Link to="/learn" onClick={() => setMobileMenuOpen(false)}>Learn</Link>,
        },
        {
            key: '/noticeboard',
            label: <Link to="/noticeboard" onClick={() => setMobileMenuOpen(false)}>Noticeboard</Link>,
        },
        {
            key: '/post',
            label: <Link to="/post" onClick={() => setMobileMenuOpen(false)}>E-DAC Post</Link>,
        },
        {
            key: '/teacher',
            label: <Link to="/teacher" onClick={() => setMobileMenuOpen(false)}>Teacher Dashboard</Link>,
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
                    justifyContent: 'space-between',
                    background: '#fff',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    padding: screens.md ? '0 24px' : '0 16px',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    {!screens.md && (
                        <Button
                            type="text"
                            icon={<MenuIcon size={24} />}
                            onClick={() => setMobileMenuOpen(true)}
                            style={{ marginRight: 16 }}
                        />
                    )}
                    <Title level={4} style={{ margin: 0, color: '#102542', marginRight: screens.md ? 48 : 0 }}>
                        E-DAC Demo
                    </Title>
                    {screens.md && (
                        <Menu
                            mode="horizontal"
                            selectedKeys={[location.pathname]}
                            items={menuItems}
                            style={{ borderBottom: 'none', minWidth: 300 }}
                        />
                    )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <Dropdown menu={{ items: userMenu }} placement="bottomRight">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                            <Avatar style={{ backgroundColor: '#F47920' }} icon={<User size={20} />} />
                            {screens.md && <span style={{ fontWeight: 500 }}>Shubham Rajput</span>}
                        </div>
                    </Dropdown>
                </div>
            </Header>

            <Drawer
                title="Menu"
                placement="left"
                onClose={() => setMobileMenuOpen(false)}
                open={mobileMenuOpen}
                width={250}
            >
                <Menu
                    mode="vertical"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    style={{ borderRight: 'none' }}
                />
            </Drawer>

            <Content style={{ padding: screens.md ? '24px' : '16px', marginTop: 0 }}>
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
