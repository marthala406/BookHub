/* global jest, vi */
import '@testing-library/jest-dom'

// Safe mock function creator compatible with Jest, Vitest, and vanilla JSDOM
const createMockFn = (fn) => {
  if (typeof jest !== 'undefined' && jest.fn) {
    return jest.fn(fn)
  }
  if (typeof vi !== 'undefined' && vi.fn) {
    return vi.fn(fn)
  }
  return fn || (() => {})
}

// Mock matchMedia which is not implemented in JSDOM but required by react-slick
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: createMockFn((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: createMockFn(), // Deprecated
    removeListener: createMockFn(), // Deprecated
    addEventListener: createMockFn(),
    removeEventListener: createMockFn(),
    dispatchEvent: createMockFn(),
  })),
})

// Mock scrollTo which is not implemented in JSDOM
window.scrollTo = () => {}

