const { Todo, Category } = require('../models');
const { Op } = require('sequelize');

exports.getAllTodos = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      sort_by = 'created_at',
      sort_order = 'DESC',
      category_id,
      completed,
      priority
    } = req.query;

    const offset = (page - 1) * limit;

    // Build where clause
    const where = {};
    
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (category_id) where.category_id = category_id;
    if (completed !== undefined) where.completed = completed === 'true';
    if (priority) where.priority = priority;

    const { count, rows } = await Todo.findAndCountAll({
      where,
      include: [{
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'color']
      }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sort_by, sort_order.toUpperCase()]]
    });

    res.json({
      data: rows,
      pagination: {
        current_page: parseInt(page),
        per_page: parseInt(limit),
        total: count,
        total_pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getTodoById = async (req, res, next) => {
  try {
    const todo = await Todo.findByPk(req.params.id, {
      include: [{
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'color']
      }]
    });

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(todo);
  } catch (error) {
    next(error);
  }
};

exports.createTodo = async (req, res, next) => {
  try {
    const { title, description, category_id, priority, due_date } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const todo = await Todo.create({
      title,
      description,
      category_id,
      priority: priority || 'medium',
      due_date
    });

    const todoWithCategory = await Todo.findByPk(todo.id, {
      include: [{
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'color']
      }]
    });

    res.status(201).json(todoWithCategory);
  } catch (error) {
    next(error);
  }
};

exports.updateTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    const { title, description, category_id, priority, due_date, completed } = req.body;

    await todo.update({
      title: title !== undefined ? title : todo.title,
      description: description !== undefined ? description : todo.description,
      category_id: category_id !== undefined ? category_id : todo.category_id,
      priority: priority !== undefined ? priority : todo.priority,
      due_date: due_date !== undefined ? due_date : todo.due_date,
      completed: completed !== undefined ? completed : todo.completed
    });

    const updatedTodo = await Todo.findByPk(todo.id, {
      include: [{
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'color']
      }]
    });

    res.json(updatedTodo);
  } catch (error) {
    next(error);
  }
};

exports.deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    await todo.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

exports.toggleComplete = async (req, res, next) => {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    await todo.update({ completed: !todo.completed });

    const updatedTodo = await Todo.findByPk(todo.id, {
      include: [{
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'color']
      }]
    });

    res.json(updatedTodo);
  } catch (error) {
    next(error);
  }
};