import { describe, it, expect, vi } from 'vitest'
import { taskApi, healthApi } from '../services/api'

// Mock axios
vi.mock('axios')

describe('API Service', () => {
  describe('taskApi', () => {
    it('taskApi object exists', () => {
      expect(taskApi).toBeDefined()
      expect(taskApi.getTasks).toBeDefined()
      expect(taskApi.createTask).toBeDefined()
      expect(taskApi.updateTask).toBeDefined()
      expect(taskApi.deleteTask).toBeDefined()
    })
  })

  describe('healthApi', () => {
    it('healthApi object exists', () => {
      expect(healthApi).toBeDefined()
      expect(healthApi.checkHealth).toBeDefined()
    })
  })
})
