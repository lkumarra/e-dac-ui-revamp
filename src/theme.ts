import type { ThemeConfig } from 'antd';

export const theme: ThemeConfig = {
    token: {
        colorPrimary: '#102542', // Navy
        colorInfo: '#102542',
        colorSuccess: '#52c41a',
        colorWarning: '#faad14',
        colorError: '#ff4d4f',
        borderRadius: 12,
        wireframe: false,
        fontFamily: "'Inter', sans-serif",
    },
    components: {
        Button: {
            borderRadius: 12,
            controlHeight: 40,
        },
        Card: {
            borderRadiusLG: 16,
        },
        Layout: {
            headerBg: '#ffffff',
            bodyBg: '#f0f2f5',
        },
    },
};
