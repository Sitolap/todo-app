import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, DatePicker, message } from 'antd';
import { useTodoContext } from '../context/TodoContext';
import dayjs from 'dayjs';

const { TextArea } = Input;
const { Option } = Select;

const TodoForm = ({ visible, onCancel, editingTodo }) => {
  const [form] = Form.useForm();
  const { categories, addTodo, editTodo } = useTodoContext();

  useEffect(() => {
    if (editingTodo) {
      form.setFieldsValue({
        ...editingTodo,
        due_date: editingTodo.due_date ? dayjs(editingTodo.due_date) : null
      });
    } else {
      form.resetFields();
    }
  }, [editingTodo, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const todoData = {
        ...values,
        due_date: values.due_date ? values.due_date.toISOString() : null
      };

      if (editingTodo) {
        await editTodo(editingTodo.id, todoData);
      } else {
        await addTodo(todoData);
      }

      form.resetFields();
      onCancel();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  return (
    <Modal
      title={editingTodo ? 'Edit Todo' : 'Create New Todo'}
      open={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      okText={editingTodo ? 'Update' : 'Create'}
      width={600}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: 'Please enter a title' }]}
        >
          <Input placeholder="Enter todo title" />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <TextArea rows={4} placeholder="Enter description (optional)" />
        </Form.Item>

        <Form.Item name="category_id" label="Category">
          <Select placeholder="Select a category" allowClear>
            {categories.map(cat => (
              <Option key={cat.id} value={cat.id}>
                <span style={{display: 'inline-block',
                  width: 12,
                  height: 12,
                  backgroundColor: cat.color,
                  borderRadius: '50%',
                  marginRight: 8
                }} />
                {cat.name}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="priority" label="Priority" initialValue="medium">
          <Select>
            <Option value="low">🟢 Low</Option>
            <Option value="medium">🟡 Medium</Option>
            <Option value="high">🔴 High</Option>
          </Select>
        </Form.Item>

        <Form.Item name="due_date" label="Due Date">
          <DatePicker style={{ width: '100%' }} showTime />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TodoForm;