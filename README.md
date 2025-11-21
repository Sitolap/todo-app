# Full Stack Todo List Application

A modern, responsive todo list application built with React, Node.js, Express, PostgreSQL, and Ant Design.

## 🚀 Features

- ✅ Create, read, update, and delete todos
- 📁 Category management with custom colors
- 🔍 Search todos by title and description
- 🎯 Filter by category, status, and priority
- 📄 Pagination support (10 items per page)
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Clean UI with Ant Design components
- 🔄 React Context API for state management

## 📸 Screenshots

![Todo List](./screenshots/todo-list.png)
![Mobile View](./screenshots/mobile-view.png)

## 🛠️ Tech Stack

**Frontend:**
- React 18 with Hooks
- Ant Design (antd) UI framework
- React Context API for state management
- Axios for API calls
- Vite for build tool

**Backend:**
- Node.js & Express
- PostgreSQL database
- Sequelize ORM
- RESTful API architecture

## 📋 Prerequisites

Before you begin, ensure you have installed:
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/todo-app.git
cd todo-app
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database credentials
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=todo_db
DB_HOST=localhost
PORT=5000
```

### 3. Database Setup
```bash
# Create database (using psql)
psql -U postgres
CREATE DATABASE todo_db;
\q

# Run migrations
npm run migrate

# (Optional) Seed sample data
npm run seed
```

### 4. Start Backend Server
```bash
npm run dev
```

Backend will run on http://localhost:5000

### 5. Frontend Setup

Open a new terminal:
```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start development server
npm run dev
```

Frontend will run on http://localhost:5173

## 🧪 Running Tests
```bash
cd backend
npm test
```

## 📡 API Documentation

### Todos Endpoints

#### Get All Todos
```http
GET /api/todos
Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 10)
  - search: string (search in title/description)
  - category_id: number
  - completed: boolean
  - priority: 'low' | 'medium' | 'high'
  - sort_by: string (default: 'created_at')
  - sort_order: 'ASC' | 'DESC' (default: 'DESC')

Response:
{
  "data": [
    {
      "id": 1,
      "title": "Complete coding challenge",
      "description": "Build full-stack todo application",
      "completed": false,
      "priority": "high",
      "due_date": "2024-08-03T23:59:59Z",
      "category_id": 2,
      "category": {
        "id": 2,
        "name": "Work",
        "color": "#3B82F6"
      },
      "created_at": "2024-07-31T10:00:00Z",
      "updated_at": "2024-07-31T10:00:00Z"
    }
  ],
  "pagination": {
    "current_page": 1,
    "per_page": 10,
    "total": 25,
    "total_pages": 3
  }
}
```

#### Create Todo
```http
POST /api/todos
Body:
{
  "title": "New todo",
  "description": "Todo description",
  "category_id": 1,
  "priority": "medium",
  "due_date": "2024-08-05T12:00:00Z"
}
```

#### Update Todo
```http
PUT /api/todos/:id
Body: (all fields optional)
{
  "title": "Updated title",
  "completed": true
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
```

#### Toggle Complete Status
```http
PATCH /api/todos/:id/complete
```

### Categories Endpoints

#### Get All Categories
```http
GET /api/categories
```

#### Create Category
```http
POST /api/categories
Body:
{
  "name": "Work",
  "color": "#3B82F6"
}
```

#### Update Category
```http
PUT /api/categories/:id
```

#### Delete Category
```http
DELETE /api/categories/:id
```

## 📝 Technical Questions Answers

### Database Design Questions

#### 1. What database tables did you create and why?

I created two main tables:

**categories table:**
- Stores todo categories with custom colors
- Fields: id, name, color, created_at, updated_at
- Purpose: Organize todos into logical groups (Work, Personal, etc.)

**todos table:**
- Stores all todo items
- Fields: id, title, description, completed, priority, due_date, category_id, created_at, updated_at
- Purpose: Main entity storing all todo information
- Relationship: Many-to-one with categories (one category can have many todos)

**Why this structure?**
- Normalized design prevents data duplication
- Foreign key relationship ensures data integrity
- Simple structure makes queries efficient
- Easy to extend with additional features

#### 2. How did you handle pagination and filtering in the database?

**Pagination:**
- Used Sequelize's `limit` and `offset` for efficient pagination
- Offset calculated as: `(page - 1) * limit`
- `findAndCountAll()` returns both data and total count

**Filtering:**
- Used Sequelize's `where` clause with operators
- `Op.iLike` for case-insensitive search
- `Op.or` for searching across multiple fields

**Indexes:**
- Added indexes on `category_id` and `completed` columns
- These are frequently used in WHERE clauses
- Significantly improves query performance
```javascript
// Example query
await Todo.findAndCountAll({
  where: {
    [Op.or]: [
      { title: { [Op.iLike]: '%search%' } },
      { description: { [Op.iLike]: '%search%' } }
    ],
    completed: false
  },
  include: [{ model: Category }],
  limit: 10,
  offset: 0,
  order: [['created_at', 'DESC']]
});
```

### Technical Decision Questions

#### 1. How did you implement responsive design?

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Responsive Strategy:**
- Used Ant Design's Grid system (Row/Col with responsive props)
- Table columns have `responsive` props to hide on smaller screens
- Mobile-first CSS approach

**Ant Design Components that helped:**
- `<Row gutter={[16, 16]}>` - Responsive spacing
- `<Col xs={24} sm={12} md={8}>` - Fluid grid
- `<Table scroll={{ x: 800 }}>` - Horizontal scroll on mobile
- `<Space wrap>` - Wraps buttons on small screens

#### 2. How did you structure your React components?

**Component Hierarchy:**
```
App (TodoProvider)
└── Layout
    └── Home
        ├── TodoList (Table)
        ├── TodoForm (Modal)
        └── CategoryManager (Modal)
```

**State Management:**
- React Context API for global state
- Local state for UI-specific data (modals, forms)
- Context provides: todos, categories, loading, pagination, filters

**Filtering & Pagination State:**
- Stored in Context as `filters` object
- `useEffect` triggers API call when filters change
- Pagination handled by Ant Design Table component

#### 3. What backend architecture did you choose and why?

**Architecture:** MVC-like pattern

**Structure:**
```
routes/ → controllers/ → models/ → database
```

**Routes:**
- Thin layer that maps HTTP methods to controller functions
- Separates todo and category routes

**Controllers:**
- Handle request/response logic
- Validate input data
- Call appropriate model methods
- Handle errors gracefully

**Why this approach?**
- Clear separation of concerns
- Easy to test individual layers
- Scalable for adding new features
- Industry-standard pattern

**Error Handling:**
- Centralized error handler middleware
- Catches Sequelize validation errors
- Returns consistent error responses
- Logs errors for debugging

#### 4. How did you handle data validation?

**Validation Strategy: Both frontend and backend**

**Frontend Validation:**
- Ant Design Form validation rules
- Real-time feedback to users
- Prevents unnecessary API calls
```javascript
<Form.Item
  name="title"
  rules={[
    { required: true, message: 'Please enter a title' },
    { max: 200, message: 'Title too long' }
  ]}
>
```

**Backend Validation:**
- Sequelize model validators
- Custom controller-level validation
- Never trust client-side data
```javascript
title: {
  type: DataTypes.STRING,
  allowNull: false,
  validate: {
    notEmpty: true,
    len: [1, 200]
  }
}
```

**Why both?**
- Frontend: Better UX
- Backend: Security (users can bypass frontend)
- Defense in depth



## 📦 Project Structure
```
todo-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── migrations/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── seeds/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 📄 License

This project is open source and available under the MIT License.