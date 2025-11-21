import React from 'react';
import { Layout as AntLayout, Typography } from 'antd';
import { CheckSquareOutlined } from '@ant-design/icons';

const { Header, Content } = AntLayout;
const { Title } = Typography;

const Layout = ({ children }) => {
  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        background: '#fff', 
        padding: '0 24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center'
      }}>
        <CheckSquareOutlined style={{ fontSize: 24, marginRight: 12, color: '#1890ff' }} />
        <Title level={3} style={{ margin: 0 }}>
          Todo App
        </Title>
      </Header>
      <Content style={{ padding: '24px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        {children}
      </Content>
    </AntLayout>
  );
};

export default Layout;