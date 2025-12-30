import React, { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/api'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('default')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadTodos()
  }, [])

  const loadTodos = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getTodos()
      
      // 응답이 배열인지 확인
      if (Array.isArray(data)) {
        setTodos(data)
      } else {
        setTodos([])
        setError('응답 데이터 형식이 올바르지 않습니다.')
      }
    } catch (error) {
      let errorMessage = '할 일 목록을 불러오는데 실패했습니다.'
      
      if (error.response) {
        errorMessage = `서버 오류: ${error.response.status}`
      } else if (error.request) {
        errorMessage = '서버에 연결할 수 없습니다. 백엔드 서버가 실행 중인지 확인해주세요.'
      } else {
        errorMessage = error.message || '알 수 없는 오류가 발생했습니다.'
      }
      
      setError(errorMessage)
      setTodos([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTodo = async () => {
    try {
      // 현재 화면에 보이는 첫 번째 TODO의 상태(중요도, 완료 유무)를 기준으로 생성
      const currentTodos = getFilteredTodos()
      const baseTodo = currentTodos.length > 0 ? currentTodos[0] : null

      const tempTodo = {
        id: `temp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        content: '',
        // 완료 유무: 현재 선택되어 있는(화면 상단) TODO의 값, 없으면 false
        done: baseTodo?.done ?? false,
        // 중요도: 기본값 Low(3)으로 설정
        priority: 3,
        isTemp: true
      }

      setTodos([tempTodo, ...todos])
    } catch (error) {
      // 에러 처리
    }
  }

  const handleUpdateTodo = async (id, updates) => {
    try {
      const targetTodo = todos.find(todo => todo.id === id)
      if (targetTodo?.isTemp) {
        const content = (updates.content ?? targetTodo.content ?? '').trim()
        if (content === '') {
          return
        }
        const newTodo = {
          content: updates.content ?? targetTodo.content ?? '',
          done: updates.done ?? targetTodo.done ?? false,
          priority: updates.priority ?? targetTodo.priority ?? 3
        }
        const createdTodo = await createTodo(newTodo)
        setTodos(prev => prev.map(todo => todo.id === id ? createdTodo : todo))
        return
      }

      const updatedTodo = await updateTodo(id, updates)
      setTodos(prev => prev.map(todo => todo.id === id ? updatedTodo : todo))
    } catch (error) {
      // 에러 처리
    }
  }

  const handleDeleteTodo = async (id) => {
    try {
      const targetTodo = todos.find(todo => todo.id === id)
      if (targetTodo?.isTemp) {
        setTodos(prev => prev.filter(todo => todo.id !== id))
        return
      }
      await deleteTodo(id)
      setTodos(prev => prev.filter(todo => todo.id !== id))
    } catch (error) {
      // 에러 처리
    }
  }

  const handleFilterChange = (e) => {
    setFilter(e.target.value)
  }

  const getFilteredTodos = () => {
    let filtered = [...todos]

    switch (filter) {
      case 'done':
        filtered = filtered.filter(todo => todo.done)
        break
      case 'undone':
        filtered = filtered.filter(todo => !todo.done)
        break
      case 'nameAsc':
        filtered.sort((a, b) => a.content.localeCompare(b.content))
        break
      case 'nameDes':
        filtered.sort((a, b) => b.content.localeCompare(a.content))
        break
      case 'priority':
        // priority: High -> 1, Mid -> 2, Low -> 3
        // 숫자가 작을수록(우선순위가 높을수록) 상단에 오도록 오름차순 정렬
        filtered.sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999))
        break
      default:
        // 기본 정렬 (생성 순서)
        break
    }

    return filtered
  }

  if (loading) {
    return <div className="app">로딩 중...</div>
  }

  return (
    <div className="app">
      <header>
        <h1>To Do List</h1>
        <button id="create-btn" onClick={handleCreateTodo}>
          새로운 todo 추가하기
        </button>
        <div>
          <label htmlFor="sort">Filter</label>
          <select id="sort" value={filter} onChange={handleFilterChange}>
            <option value="default">기본(정렬전)</option>
            <option value="done">완료된 항목만</option>
            <option value="undone">미완료 항목만</option>
            <option value="nameAsc">이름 오름차순</option>
            <option value="nameDes">이름 내림차순</option>
            <option value="priority">중요도순</option>
          </select>
        </div>
      </header>
      {error && (
        <div style={{ 
          padding: '1rem', 
          marginBottom: '1rem', 
          backgroundColor: 'rgba(255, 0, 0, 0.1)', 
          border: '1px solid red',
          borderRadius: '4px',
          color: '#fff'
        }}>
          <strong>오류:</strong> {error}
          <button 
            onClick={loadTodos} 
            style={{ 
              marginLeft: '1rem', 
              padding: '0.5rem 1rem',
              backgroundColor: 'crimson',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            다시 시도
          </button>
        </div>
      )}
      <TodoList
        todos={getFilteredTodos()}
        onUpdate={handleUpdateTodo}
        onDelete={handleDeleteTodo}
      />
    </div>
  )
}

export default App
