# Task Manager App

React Native Task Manager application.

## Features

- Add new tasks
- Mark tasks as completed
- Delete tasks
- Edit tasks with long press
- Delete all completed tasks

## Components Structure

App
 └── TaskScreen (index.jsx)
      ├── TaskInput
      │    └── onAdd(title)
      │
      ├── TaskItem
      │    ├── task
      │    ├── onToggle(id)
      │    ├── onDelete(id)
      │    └── onEdit(id, newTitle)
      │
      └── deleteCompleted()
## State

TaskScreen:
- tasks — all tasks
- doneCount — completed tasks count

TaskItem:
- isEditing — editing mode
- newTitle — edited task title

## Props

| Component | Props |
|---|---|
| TaskInput | onAdd |
| TaskItem | task |
| TaskItem | onToggle |
| TaskItem | onDelete |
| TaskItem | onEdit |

## Technologies

- React Native
- JavaScript
- React Hooks (useState)