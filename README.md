# 📋 TaskFlow — Premium Project Management Tool

> **Designed & Developed by Pritam Naskar (Rehan'Z Digital Network)**

A premium, production-ready kanban-style project management application built with React, featuring drag-and-drop tasks, team collaboration, and real-time updates.

---

## ✨ Features

### 🎯 Core Functionality
- **Kanban Board** — Visual task management with drag-and-drop
- **Multiple Boards** — Organize projects separately
- **Task Management** — Create, edit, delete, and move tasks
- **Drag & Drop** — Smooth task movement between columns
- **Team Collaboration** — Assign tasks to team members
- **Priority Levels** — Low, Medium, High, Urgent
- **Deadline Tracking** — Due dates with overdue indicators
- **Tags System** — Categorize tasks with custom tags

### 🎨 Design & UX
- **Premium UI** — Modern, clean design with gradient accents
- **Dark/Light Mode** — Toggle between themes
- **Responsive** — Works on mobile, tablet, desktop
- **Smooth Animations** — Drag feedback, hover effects
- **Visual Indicators** — Color-coded priorities, overdue alerts
- **Avatar System** — Team member visualization

### ⚡ Technical Features
- **React 18** — Latest React with hooks
- **DnD Kit** — Smooth drag and drop functionality
- **Context API** — Global state management
- **LocalStorage** — Persistent data across sessions
- **Lucide Icons** — Beautiful, consistent icons
- **Vite** — Lightning-fast development

---

## 📁 Project Structure

```
taskflow/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Board navigation
│   │   ├── KanbanBoard.jsx      # Main board with DnD
│   │   ├── Column.jsx           # Task column/list
│   │   ├── TaskCard.jsx         # Individual task card
│   │   ├── TaskModal.jsx        # Create/edit task dialog
│   │   ├── BoardModal.jsx       # Create board dialog
│   │   └── Toast.jsx            # Notifications
│   ├── pages/
│   │   └── Dashboard.jsx        # Main dashboard page
│   ├── context/
│   │   └── TaskContext.jsx      # Global state
│   ├── data/
│   │   └── initialData.js       # Sample data
│   ├── styles/
│   │   └── global.css           # Complete styling
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Installation

```bash
# 1. Extract project
unzip taskflow.zip
cd taskflow

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# Opens at http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎮 How to Use

### Managing Boards
1. Click "Add New Board" in sidebar
2. Enter board name, description, icon, and color
3. Switch between boards by clicking them in sidebar

### Managing Tasks
1. Click "Add Task" in any column
2. Fill in task details (title, description, priority, etc.)
3. Assign team members
4. Set due date
5. Add tags for categorization

### Drag & Drop
- Click and drag any task card
- Drop it in a different column to move it
- Visual feedback shows where task will land

### Priority Levels
- **Low** (Green) — Nice to have
- **Medium** (Yellow) — Should do soon
- **High** (Orange) — Important
- **Urgent** (Red) — Critical

---

## 🌐 Deployment

### Netlify (Recommended)

```bash
# Build
npm run build

# Deploy
# Drag dist/ folder to netlify.com
```

### Vercel

```bash
npm i -g vercel
vercel
```

### GitHub Pages

```bash
# Update vite.config.js:
export default defineConfig({
  base: '/taskflow/',
  plugins: [react()],
})

# Deploy
npm run build
npx gh-pages -d dist
```

---

## 🎨 Customization

### Change Theme Colors

Edit `src/styles/global.css`:

```css
:root {
  --primary: #6366f1;  /* Main brand color */
  --accent: #ec4899;   /* Accent color */
}
```

### Add Team Members

Edit `src/data/initialData.js`:

```javascript
export const teamMembers = [
  { id: 1, name: 'Your Name', avatar: 'YN', color: '#6366f1' },
  // Add more...
];
```

### Add Boards

Edit `src/data/initialData.js`:

```javascript
export const initialBoards = [
  {
    id: 'board-1',
    name: 'Your Board',
    description: 'Description',
    color: '#6366f1',
    icon: '🎨',
  },
];
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| DnD Kit | Drag and Drop |
| Context API | State Management |
| LocalStorage | Data Persistence |
| Lucide React | Icons |
| Vite | Build Tool |

---

## 📱 Responsive Design

- **Mobile** (<768px) — Optimized for touch
- **Tablet** (768px-1024px) — Balanced layout
- **Desktop** (1024px+) — Full kanban experience

---

## 🔧 Key Features Explained

### Drag and Drop
- Built with @dnd-kit/core
- Smooth animations
- Visual feedback
- Touch-friendly on mobile

### State Management
- React Context API
- LocalStorage sync
- No external dependencies
- Simple and performant

### Data Persistence
- All data saved to LocalStorage
- Survives page refreshes
- Per-board organization
- Theme preference saved

---

## 📊 Sample Data Included

- **2 Sample Boards** (Website Redesign, Mobile App)
- **8 Sample Tasks** with varied priorities
- **5 Team Members** with avatars
- **4 Columns per Board** (customizable)
- **Task Tags, Descriptions, Due Dates**

---

## 🎯 Use Cases

- **Software Development** — Sprint planning, bug tracking
- **Design Projects** — Client work, design systems
- **Marketing** — Campaign planning, content calendar
- **Personal** — Task management, goal tracking
- **Team Collaboration** — Any multi-person project

---

## 📚 Component Overview

### KanbanBoard
- Main container for drag-and-drop
- Handles all DnD events
- Renders columns and tasks

### Column
- Contains tasks in a category
- Drop zone for tasks
- Add task button

### TaskCard
- Draggable task item
- Shows priority, assignees, due date
- Click to edit

### TaskModal
- Create/edit task form
- Assign team members
- Set priority and due date

---

## 🚀 Performance

Expected Metrics:
- **Lighthouse Score:** 95+
- **First Paint:** <1s
- **Interactive:** <2s
- **Bundle Size:** ~150KB

Optimizations:
- Code splitting
- Lazy loading
- Efficient re-renders
- Minimal dependencies

---

## 🔒 Data Privacy

- All data stored locally in browser
- No backend required
- No data transmitted
- Complete privacy

---

## 📞 Support

**Developer:** Pritam Naskar  
**Brand:** Rehan'Z Digital Network

For customization or freelance work, contact via email.

---

## 📄 License

Created as a portfolio piece by Pritam Naskar.

**For Clients:** Full ownership upon delivery  
**For Developers:** Learn from the code, create unique projects

---

## 🎉 Project Complete

**Status:** ✅ Production Ready  
**Quality:** Premium / Client-Ready  
**Features:** Complete Kanban System  
**DnD:** Smooth & Responsive  
**Theme:** Dark/Light Toggle  

**Built with ❤️ by Pritam Naskar (Rehan'Z Digital Network)**

---

*Transform your workflow with TaskFlow!*
