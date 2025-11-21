const { Category, Todo } = require('../models');

const seedData = async () => {
  try {
    // Clear existing data
    await Todo.destroy({ where: {} });
    await Category.destroy({ where: {} });

    // Create categories
    const categories = await Category.bulkCreate([
      { name: 'Work', color: '#3B82F6' },
      { name: 'Personal', color: '#10B981' },
      { name: 'Shopping', color: '#F59E0B' },
      { name: 'Health', color: '#EF4444' }
    ]);

    // Create todos
    await Todo.bulkCreate([
      {
        title: 'Complete coding challenge',
        description: 'Build full-stack todo application for Industrix',
        priority: 'high',
        category_id: categories[0].id,
        due_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Buy groceries',
        description: 'Milk, eggs, bread, vegetables',
        priority: 'medium',
        category_id: categories[2].id,
        completed: false
      },
      {
        title: 'Morning workout',
        description: '30 minutes cardio + stretching',
        priority: 'high',
        category_id: categories[3].id,
        completed: true
      },
      {
        title: 'Review pull requests',
        description: 'Check team PRs and provide feedback',
        priority: 'medium',
        category_id: categories[0].id
      },
      {
        title: 'Schedule dentist appointment',
        description: 'Call clinic for checkup',
        priority: 'low',
        category_id: categories[1].id
      }
    ]);

    console.log('✅ Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seedData();