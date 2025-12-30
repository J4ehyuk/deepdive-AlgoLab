import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api/todo'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 모든 할 일 조회
export const getTodos = async () => {
  const response = await api.get('')
  return response.data
}

// 할 일 생성
export const createTodo = async (todo) => {
  const response = await api.post('', todo)
  return response.data
}

// 할 일 수정
export const updateTodo = async (id, updates) => {
  const response = await api.patch(`/${id}`, updates)
  return response.data
}

// 할 일 삭제
export const deleteTodo = async (id) => {
  const response = await api.delete(`/${id}`)
  return response.data
}

