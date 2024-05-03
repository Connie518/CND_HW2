import { describe, test, expect, vi } from 'vitest'
import * as services from '../src/services/todo'
import * as TodoRepo from '../src/repo/todo'

describe('addTodo Function Testing', () => {
    test('add a correct todo', async () => {
        const todoBody = {
            name: 'HW2',
            description: 'Finish HW2',
            status: false
        }

        vi.spyOn(TodoRepo, 'createTodo').mockImplementation(async (todoBody) => {
        return {
            ...todoBody,
            id: '1'
        }
        })

        const newTodo = await services.addTodo(todoBody)

        expect(newTodo.name).toBe(todoBody.name)
        expect(newTodo.description).toBe(todoBody.description)
        expect(newTodo.status).toBe(todoBody.status)
    })
})