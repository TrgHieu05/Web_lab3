import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const items = Array.from({ length: 9 }, (_, i) => i + 1)

  return (
    <nav className="sidebar">
      <div className="sidebar-title">Exercises</div>
      <ul className="sidebar-list">
        {items.map((n) => (
          <li key={n}>
            <NavLink
              to={`/exercise/${n}`}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
              end
            >
              Exercise {n}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}