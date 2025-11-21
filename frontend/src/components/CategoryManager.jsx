import React, { useState } from 'react';
import { 
  Modal, 
  Form, 
  Input, 
  Button, 
  Space, 
  List, 
  Tag,
  Popconfirm,
  message 
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { useTodoContext } from '../context/TodoContext';
import { createCategory, deleteCategory } from '../api/api';

const CategoryManager = ({ visible, onCancel }) => {
  const [form] = Form.useForm();
  const { categories, fetchCategories } = useTodoContext();
  const [loading, setLoading] = useState(false);

  const handleAddCategory = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      await createCategory(values);
      message.success('Category created successfully');
      form.resetFields();
      fetchCategories();
    } catch (error) {
      message.error('Failed to create category');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await deleteCategory(id);
      message.success('Category deleted successfully');
      fetchCategories();
    } catch (error) {
      message.error('Failed to delete category');
    }
  };

  const colorPresets = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
    '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'
  ];

  return (
    <Modal
      title="Manage Categories"
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={600}
    >
      <Form form={form} layout="inline" style={{ marginBottom: 16 }}>
        <Form.Item
          name="name"
          rules={[{ required: true, message: 'Please enter category name' }]}
          style={{ flex: 1 }}
        >
          <Input placeholder="Category name" />
        </Form.Item>
        
        <Form.Item
          name="color"
          rules={[{ required: true, message: 'Please select a color' }]}
        >
          <Input type="color" style={{ width: 60 }} />
        </Form.Item>

        <Form.Item>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAddCategory}
            loading={loading}
          >
            Add
          </Button>
        </Form.Item>
      </Form>

      <div style={{ marginBottom: 16 }}>
        <Space wrap>
          {colorPresets.map(color => (
            <div
              key={color}
              style={{
                width: 32,
                height: 32,
                backgroundColor: color,
                borderRadius: 4,
                cursor: 'pointer',
                border: '2px solid #eee'
              }}
              onClick={() => form.setFieldsValue({ color })}
            />
          ))}
        </Space>
      </div>

      <List
        dataSource={categories}
        renderItem={item => (
          <List.Item
            actions={[
              <Popconfirm
                title="Delete this category?"
                onConfirm={() => handleDeleteCategory(item.id)}
                okText="Yes"
                cancelText="No"
              >
                <Button 
                  type="link" 
                  danger 
                  icon={<DeleteOutlined />}
                  size="small"
                >
                  Delete
                </Button>
              </Popconfirm>
            ]}
          >
            <Space>
              <div
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: item.color,
                  borderRadius: '50%'
                }}
              />
              <span>{item.name}</span>
            </Space>
          </List.Item>
        )}
      />
    </Modal>
  );
};

export default CategoryManager;