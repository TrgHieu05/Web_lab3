import TodoList from './TodoList.jsx'
import TodoForm from './TodoForm.jsx'
import { useState } from 'react'

export default function TodoApp() {
  function createID() {
    const maxId = todos.reduce((max, todo) => Math.max(max, todo.id), 0)
    return maxId + 1
  }

  const addTodo = (description) => {
    setTodos([{ id: createID(), description, completed: false }, ...todos])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const [todos, setTodos] = useState([
    { id: 1, description: 'Buy milk', completed: false },
    { id: 2, description: 'Walk the dog', completed: true },
    { id: 3, description: 'Learn React', completed: false },
  ])

  return (
    <div>
      <h4>Todo App</h4>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
    </div>
  )
}

