export default function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        className="todo-checkbox"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <p className="todo-text">{todo.description}</p>
      <button className="btn btn-danger" onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  )
}
