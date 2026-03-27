# Task Management Application

A simple, clean, and responsive task management application built with React, Typescript and Zustand.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [State Management](#state-management)

## ✨ Features

- **Add Tasks** - Create new tasks with title, description, and status
- **Edit Tasks** - Update existing task details anytime
- **Delete Tasks** - Remove tasks from the list with confirmation
- **Mark as Complete** - Toggle task completion status with one click
- **Filter Tasks** - Filter by Pending, In Progress, or Completed status
- **Search Tasks** - Search through all tasks by title or description
- **Persistent Storage** - Tasks are saved in local storage (won't be lost on refresh)
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Form Validation** - Title field validation with error messages
- **Accordion Groups** - Tasks organized in collapsible status groups

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.0+ | UI Framework |
| TypeScript | 4.0+ | Type Safety |
| Zustand | 5.0+ | State Management |
| Lucide React | Latest | Icons |
| CSS | Custom | Styling (no frameworks) |

📖 Usage
1. Adding a Task
    Click the "New Task" button (blue button in search bar)
    Click the + button on mobile devices
    Fill in the form:
        Title (required)
        Description (optional)
        Status (Pending, In Progress, or Completed)
        Click "Add" to save

2. Editing a Task
    Click the Edit icon (pencil ✏️)
    Modify the task details
    Click "Update" to save changes

3. Deleting a Task
    Click the Delete icon (trash bin 🗑️)
    Confirm the deletion in the popup

4. One Click to Move the Task to next Status
    Click the circle icon ○ next to any task to move to the next status (Pending -> In Progress -> Completed)
    Completed tasks show a checkmark ✓ and strikethrough text

5. Filtering Tasks
    Click the Filter dropdown
    Select one or more status options:
        ✅ All Tasks
        ⏳ Pending
        🔄 In Progress
        ✅ Completed
    Tasks display in accordion-style groups by status
    Click "Clear Filters" to reset

6. Searching Tasks
    Type in the search bar at the top
    Searches through task titles and descriptions
    Results update in real-time

7. 📊 Productivity Stats
Track your task completion progress with the Productivity Stats card located at the bottom of the page.

Stats Overview:
1. Completed
    Total number of tasks marked as completed
2. In Progress
    Total number of tasks currently being worked on
3. Pending
    Total number of tasks not yet started
4. Overall Progress
    Percentage of tasks completed out of total task

🗄️ State Management
The application uses Zustand for state management with persistence:

Store Features:
    Persistent Storage: All tasks saved to browser's localStorage
    Updates: Changes reflect on add/edit/delete actions
    Data Persistence: Data survives browser refresh and closure
    Type Safety: Full TypeScript types for all state and actions

Available Actions:
    addTask
        Add a new task
    updateTask
        Update an existing task
    deleteTask
        Remove a task from the list
    toggleStatus
        Toggle task to next status (cycle)


# Design Decisions & Additional Features:

The application adheres closely to the Figma design patterns while incorporating targeted enhancements for improved usability and efficiency:

Productivity Stats Card: Added overview metrics for quick performance insights.

Enhanced UX Elements: Implemented validation, "read more" expanders for lengthy text, desktop CTA for adding tasks, and mobile-exclusive FAB.

Streamlined Task Management: Replaced full-page navigation with in-place modals for quick add/edit actions; enabled instant status progression via checkbox clicks.

Header & Branding: Retained user name in the top-right header, added logo for brand consistency.

Filtering & Visuals: Introduced filter options, status chips with icons, subtle animations, and color-coded visuals for intuitive task status recognition.

These changes prioritize accessibility, and visual clarity.