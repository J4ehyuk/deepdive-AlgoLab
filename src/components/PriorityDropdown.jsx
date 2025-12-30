import React, { useState, useRef, useEffect } from 'react'

// priority 숫자를 문자열로 변환하는 함수
const getPriorityLabel = (priorityNumber) => {
  const map = { 1: 'High', 2: 'Mid', 3: 'Low' }
  return map[priorityNumber] || 'Low'
}

// 문자열을 priority 숫자로 변환하는 함수
const getPriorityNumber = (label) => {
  const map = { High: 1, Mid: 2, Low: 3 }
  return map[label] || 3
}

function PriorityDropdown({ priority, onChange, onOpenChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
        if (onOpenChange) {
          onOpenChange(false)
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handlePriorityClick = () => {
    setIsOpen((prev) => {
      const next = !prev
      if (onOpenChange) {
        onOpenChange(next)
      }
      return next
    })
  }

  const handleOptionClick = (label) => {
    const priorityNumber = getPriorityNumber(label)
    onChange(priorityNumber)
    setIsOpen(false)
    if (onOpenChange) {
      onOpenChange(false)
    }
  }

  const getPriorityClass = () => {
    const label = getPriorityLabel(priority ?? 3)
    return `priority priority${label}`
  }

  const priorityLabel = getPriorityLabel(priority ?? 3)

  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      <div className={getPriorityClass()} onClick={handlePriorityClick}>
        {priorityLabel}
      </div>
      {isOpen && (
        <div className="priority-dropdown">
          {['High', 'Mid', 'Low'].map(level => (
            <div
              key={level}
              className="priority-option"
              onClick={() => handleOptionClick(level)}
            >
              {level}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PriorityDropdown
