import Panel from './Panel.jsx'
import { useState, Fragment } from 'react'

export default function Accordion({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(null)

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <Fragment key={item.label ?? index}>
          <Panel
            Label={item.label}
            isActive={index === activeIndex}
            onToggle={() => handleToggle(index)}
          >
            {item.content}
          </Panel>
          <hr />
        </Fragment>
      ))}
    </div>
  )
}