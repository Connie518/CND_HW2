import { describe, test, expect, vi } from 'vitest'
import * as services from '../src/services/todo'
import * as TodoRepo from '../src/repo/todo'

describe('getTodos Function Testing', () => {
  test('should return all todos', async () => {
    const todos = [
      {id: '1', name: 'HW1', description: 'Finish HW1', status: false},
      {id: '2', name: 'HW2', description: 'Finish HW2', status: true}
    ]

    vi.spyOn(TodoRepo, 'findAllTodos').mockImplementation(async () => {
        return todos
    })
      
    const result = await services.getTodos()

    expect(result).toEqual(todos)
  })
})