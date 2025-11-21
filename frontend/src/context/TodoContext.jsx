import React, { createContext, useContext, useState, useEffect } from 'react';
import { getTodos, getCategories, createTodo, updateTodo, deleteTodo, toggleTodoComplete } from '../api/api';
import { message } from 'antd';

const TodoContext = createContext();

export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodoContext must be used within TodoProvider');
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 10,
    total: 0,
    total_pages: 0
  });
  const [filters, setFilters] = useState({
    search: '',
    category_id: null,
    completed: null,
    priority: null
  });

  // Fetch todos
  const fetchTodos = async (page = 1) => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: pagination.per_page,
        ...filters
      };
      
      const response = await getTodos(params);
      setTodos(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      message.error('Failed to fetch todos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      message.error('Failed to fetch categories');
      console.error(error);
    }
  };

  // Add todo
  const addTodo = async (todoData) => {
    try {
      await createTodo(todoData);
      message.success('Todo created successfully');
      fetchTodos(pagination.current_page);
    } catch (error) {
      message.error('Failed to create todo');
      throw error;
    }
  };

  // Update todo
  const editTodo = async (id, todoData) => {
    try {
      await updateTodo(id, todoData);
      message.success('Todo updated successfully');
      fetchTodos(pagination.current_page);
    } catch (error) {
      message.error('Failed to update todo');
      throw error;
    }
  };

  // Delete todo
  const removeTodo = async (id) => {
    try {
      await deleteTodo(id);
      message.success('Todo deleted successfully');
      fetchTodos(pagination.current_page);
    } catch (error) {
      message.error('Failed to delete todo');
      throw error;
    }
  };

  // Toggle complete
  const toggleComplete = async (id) => {
    try {
      await toggleTodoComplete(id);
      fetchTodos(pagination.current_page);
    } catch (error) {
      message.error('Failed to toggle todo status');
      throw error;
    }
  };

  // Update filters
  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchTodos(1);
  }, [filters]);

  const value = {
    todos,
    categories,
    loading,
    pagination,
    filters,
    fetchTodos,
    addTodo,
    editTodo,
    removeTodo,
    toggleComplete,
    updateFilters
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};