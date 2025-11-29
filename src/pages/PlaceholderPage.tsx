import React from 'react';
import { Result, Button } from 'antd';
import { Link, useLocation } from 'react-router-dom';

const PlaceholderPage: React.FC = () => {
    const location = useLocation();
    const pageName = location.pathname.substring(1).replace('-', ' ').toUpperCase();

    return (
        <Result
            status="info"
            title={`${pageName} Under Construction`}
            subTitle="This page is part of the full site replication and will be implemented soon."
            extra={
                <Link to="/">
                    <Button type="primary">Back Home</Button>
                </Link>
            }
        />
    );
};

export default PlaceholderPage;
