import React, { useState, useEffect, useRef } from 'react'
import PriorityDropdown from './PriorityDropdown'

function TodoItem({ todo, onUpdate, onDelete }) {
  const [content, setContent] = useState(todo.content ?? '')
  const [isEditing, setIsEditing] = useState(!todo.content)
  const [isPriorityOpen, setIsPriorityOpen] = useState(false)
  const [showEmptyWarning, setShowEmptyWarning] = useState(false)
  const itemRef = useRef(null)
  const inputRef = useRef(null)

  // todo.content가 변경되면 state 업데이트
  useEffect(() => {
    setContent(todo.content ?? '')
  }, [todo.content])

  const handleCheckboxChange = (e) => {
    onUpdate(todo.id, { 
      done: e.target.checked,
      content: todo.content || content,
      priority: todo.priority
    })
  }

  const handleTextChange = (e) => {
    const nextValue = e.target.value
    setContent(nextValue)
    if (nextValue.trim() !== '') {
      setShowEmptyWarning(false)
    }
  }

  const handleItemBlur = (event) => {
    if (itemRef.current && itemRef.current.contains(event.relatedTarget)) {
      return
    }
    if (todo.isTemp && (content ?? '').trim() === '') {
      setShowEmptyWarning(true)
      setIsEditing(true)
      if (inputRef.current) {
        setTimeout(() => {
          inputRef.current?.focus()
        }, 0)
      }
      return
    }
    setIsEditing(false)
    // 아이템에서 포커스가 벗어나면 내용/완료/중요도를 함께 저장
    onUpdate(todo.id, { 
      content,
      done: todo.done ?? false,
      priority: todo.priority ?? 3
    })
  }

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isEditing])

  const handleEditClick = () => {
    setIsEditing(true)
  }

  const handlePriorityChange = (priorityNumber) => {
    onUpdate(todo.id, { 
      priority: priorityNumber,
      content: todo.content || content,
      done: todo.done
    })
  }

  const handleDelete = () => {
    onDelete(todo.id)
  }

  return (
    <div
      ref={itemRef}
      className={`item ${todo.done ? 'complete' : ''} ${isPriorityOpen ? 'dropdown-open' : ''} ${showEmptyWarning ? 'warning-open' : ''}`}
      onBlurCapture={handleItemBlur}
    >
      <input
        type="checkbox"
        checked={todo.done ?? false}
        onChange={handleCheckboxChange}
      />
      <div className="content-field">
        <input
          ref={inputRef}
          type="text"
          value={content ?? ''}
          onChange={handleTextChange}
          disabled={!isEditing}
          onFocus={() => setIsEditing(true)}
        />
        {showEmptyWarning && (
          <div className="empty-warning">내용을 입력해 주세요.</div>
        )}
      </div>
      <PriorityDropdown
        priority={todo.priority}
        onChange={handlePriorityChange}
        onOpenChange={setIsPriorityOpen}
      />
      <div className="actions">
        <button className="material-icons" onClick={handleEditClick}>
          edit
        </button>
        <button className="material-icons remove-btn" onClick={handleDelete}>
          remove_circles
        </button>
      </div>
    </div>
  )
}

export default TodoItem
