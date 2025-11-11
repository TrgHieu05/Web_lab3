import chevronDown from './assets/chevron-down.svg'

export default function Panel({ Label, children, isActive = false, onToggle }) {
  return (
    <div className={`panel ${isActive ? 'active' : ''}`}>
      <div className="panel-header" aria-expanded={isActive}>
        <h4 className="panel-title">{Label}</h4>
        <img
          src={chevronDown}
          alt="chevron-down"
          className={`panel-toggle ${isActive ? 'rotated' : ''}`}
          onClick={onToggle}
        />
      </div>
      <div className="panel-content">
        {children}
      </div>
    </div>
  )
}