import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import ExercisePage from './pages/ExercisePage.jsx'

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Navigate to="/exercise/1" replace />} />
          <Route path="/exercise/:id" element={<ExercisePage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
