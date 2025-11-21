import React from 'react';
import { ConfigProvider } from 'antd';
import Layout from './components/Layout';
import Home from './pages/Home';
import { TodoProvider } from './context/TodoContext';
import './App.css';

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
        },
      }}
    >
      <TodoProvider>
        <Layout>
          <Home />
        </Layout>
      </TodoProvider>
    </ConfigProvider>
  );
}

export default App;