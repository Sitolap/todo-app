import React, { useState } from 'react';
import { 
  Button, 
  Input, 
  Space, 
  Card, 
  Row, 
  Col,
  Select,
  Typography 
} from 'antd';
import { 
  PlusOutlined, 
  SearchOutlined,
  AppstoreAddOutlined,
  FilterOutlined
} from '@ant-design/icons';
import TodoList from '../components/TodoList';
import TodoForm from '../components/TodoForm';
import CategoryManager from '../components/CategoryManager';
import { useTodoContext } from '../context/TodoContext';

const { Title } = Typography;
const { Option } = Select;

const Home = () => {
  const [todoModalVisible, setTodoModalVisible] = useState(false);
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const { categories, filters, updateFilters } = useTodoContext();

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setTodoModalVisible(true);
  };

  const handleModalClose = () => {
    setTodoModalVisible(false);
    setEditingTodo(null);
  };

  return (
    <div>
      <Card style={{ marginBottom: 24 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={24} md={8}>
            <Title level={4} style={{ margin: 0 }}>
              My Todos
            </Title>
          </Col>
          
          <Col xs={24} sm={24} md={16}>
            <Space 
              style={{ width: '100%', justifyContent: 'flex-end' }}
              wrap
            >
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setTodoModalVisible(true)}
              >
                New Todo
              </Button>
              <Button
                icon={<AppstoreAddOutlined />}
                onClick={() => setCategoryModalVisible(true)}
              >
                Manage Categories
              </Button>
            </Space>
          </Col>
        </Row>

        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col xs={24} sm={12} md={8}>
            <Input
              placeholder="Search todos..."
              prefix={<SearchOutlined />}
              allowClear
              value={filters.search}
              onChange={(e) => updateFilters({ search: e.target.value })}
            />
          </Col>

          <Col xs={12} sm={6} md={4}>
            <Select
              placeholder="Category"
              allowClear
              style={{ width: '100%' }}
              value={filters.category_id}
              onChange={(value) => updateFilters({ category_id: value })}
            >
              {categories.map(cat => (
                <Option key={cat.id} value={cat.id}>
                  {cat.name}
                </Option>
              ))}
            </Select>
          </Col>

          <Col xs={12} sm={6} md={4}>
            <Select
              placeholder="Status"
              allowClear
              style={{ width: '100%' }}
              value={filters.completed}
              onChange={(value) => updateFilters({ completed: value })}
            >
              <Option value="false">Active</Option>
              <Option value="true">Completed</Option>
            </Select>
          </Col>

          <Col xs={12} sm={6} md={4}>
            <Select
              placeholder="Priority"
              allowClear
              style={{ width: '100%' }}
              value={filters.priority}
              onChange={(value) => updateFilters({ priority: value })}
            >
              <Option value="high">🔴 High</Option>
              <Option value="medium">🟡 Medium</Option>
              <Option value="low">🟢 Low</Option>
            </Select>
          </Col>
        </Row>
      </Card>

      <Card>
        <TodoList onEdit={handleEdit} />
      </Card>

      <TodoForm
        visible={todoModalVisible}
        onCancel={handleModalClose}
        editingTodo={editingTodo}
      />

      <CategoryManager
        visible={categoryModalVisible}
        onCancel={() => setCategoryModalVisible(false)}
      />
    </div>
  );
};

export default Home;