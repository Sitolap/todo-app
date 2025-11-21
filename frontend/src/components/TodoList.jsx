import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Space, 
  Tag, 
  Popconfirm, 
  Checkbox,
  Typography,
  Tooltip
} from 'antd';
import { 
  EditOutlined, 
  DeleteOutlined, 
  CalendarOutlined 
} from '@ant-design/icons';
import { useTodoContext } from '../context/TodoContext';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const { Text } = Typography;

const TodoList = ({ onEdit }) => {
  const { todos, loading, pagination, fetchTodos, removeTodo, toggleComplete } = useTodoContext();

  const priorityColors = {
    high: 'red',
    medium: 'orange',
    low: 'green'
  };

  const columns = [
    {
      title: 'Status',
      key: 'completed',
      width: 80,
      render: (_, record) => (
        <Checkbox
          checked={record.completed}
          onChange={() => toggleComplete(record.id)}
        />
      ),
      responsive: ['xs', 'sm', 'md', 'lg']
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <div>
          <Text 
            style={{ 
              textDecoration: record.completed ? 'line-through' : 'none',
              color: record.completed ? '#999' : '#000'
            }}
            strong
          >
            {text}
          </Text>
          {record.description && (
            <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
              {record.description}
            </div>
          )}
        </div>
      ),
      responsive: ['xs', 'sm', 'md', 'lg']
    },
    {
      title: 'Category',
      key: 'category',
      width: 120,
      render: (_, record) => (
        record.category ? (
          <Tag color={record.category.color}>
            {record.category.name}
          </Tag>
        ) : (
          <Text type="secondary">No category</Text>
        )
      ),
      responsive: ['sm', 'md', 'lg']
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority) => (
        <Tag color={priorityColors[priority]}>
          {priority.toUpperCase()}
        </Tag>
      ),
      responsive: ['md', 'lg']
    },
    {
      title: 'Due Date',
      dataIndex: 'due_date',
      key: 'due_date',
      width: 150,
      render: (date) => (
        date ? (
          <Tooltip title={dayjs(date).format('YYYY-MM-DD HH:mm')}>
            <Space>
              <CalendarOutlined />
              <Text>{dayjs(date).fromNow()}</Text>
            </Space>
          </Tooltip>
        ) : (
          <Text type="secondary">No due date</Text>
        )
      ),
      responsive: ['lg']
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
            size="small"
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this todo?"
            onConfirm={() => removeTodo(record.id)}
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
        </Space>
      ),
      responsive: ['xs', 'sm', 'md', 'lg']
    }
  ];

  const handleTableChange = (pagination) => {
    fetchTodos(pagination.current);
  };

  return (
    <Table
      columns={columns}
      dataSource={todos}
      rowKey="id"
      loading={loading}
      pagination={{
        current: pagination.current_page,
        pageSize: pagination.per_page,
        total: pagination.total,
        showSizeChanger: false,
        showTotal: (total) => `Total ${total} todos`
      }}
      onChange={handleTableChange}
      scroll={{ x: 800 }}
    />
  );
};

export default TodoList;