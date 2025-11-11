import { useState } from 'react'

export default function TodoForm({ addTodo }) {
    const [description, setDescription] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        addTodo(description)
        setDescription('')
    }

    const handleChange = (e) => {
        setDescription(e.target.value)
    }
    
    return (
        <div className="todo-form-wrap">
            <form className="todo-form">
                <input className="input" type="text" placeholder="Add a new todo" value={description} onChange={handleChange} />
                <button className="btn" type="submit" onClick={handleSubmit}>Add todo</button>
            </form>
        </div>
    )
}