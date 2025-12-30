const express = require('express')
const cors = require('cors')
const app = express()
const PORT = 5000

// 미들웨어
app.use(cors())
app.use(express.json())

// 메모리 저장소 (실제로는 데이터베이스를 사용해야 함)
let todos = []
let nextId = 1

// 모든 할 일 조회
app.get('/api/todos', (req, res) => {
  res.json(todos)
})

// 할 일 생성
app.post('/api/todos', (req, res) => {
  const { text, complete, priority } = req.body
  
  const newTodo = {
    id: nextId++,
    text: text || '',
    complete: complete || false,
    priority: priority || 'Low',
    createdAt: new Date().toISOString()
  }
  
  todos.push(newTodo)
  res.status(201).json(newTodo)
})

// 할 일 수정
app.put('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const { text, complete, priority } = req.body
  
  const todoIndex = todos.findIndex(todo => todo.id === id)
  
  if (todoIndex === -1) {
    return res.status(404).json({ error: '할 일을 찾을 수 없습니다.' })
  }
  
  // 업데이트할 필드만 변경
  if (text !== undefined) todos[todoIndex].text = text
  if (complete !== undefined) todos[todoIndex].complete = complete
  if (priority !== undefined) todos[todoIndex].priority = priority
  
  todos[todoIndex].updatedAt = new Date().toISOString()
  
  res.json(todos[todoIndex])
})

// 할 일 삭제
app.delete('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const todoIndex = todos.findIndex(todo => todo.id === id)
  
  if (todoIndex === -1) {
    return res.status(404).json({ error: '할 일을 찾을 수 없습니다.' })
  }
  
  todos.splice(todoIndex, 1)
  res.status(204).send()
})

// 서버 시작
app.listen(PORT, () => {
  console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다.`)
})

