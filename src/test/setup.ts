// Test setup file
import { beforeAll, afterAll } from 'vitest'

// Global test configuration
beforeAll(() => {
  console.log('Running tests...')
})

afterAll(() => {
  console.log('Tests completed')
})

// Mock window.matchMedia for CSS media queries
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => {
    return {
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }
  },
})
