import { describe, expect, it } from 'vitest'
import { FORCE_CLOSED, isClosed } from './closed'

describe('isClosed', () => {
  it('follows the manual switch only', () => {
    expect(isClosed()).toBe(FORCE_CLOSED)
  })
  it('is open by default', () => {
    expect(FORCE_CLOSED).toBe(false)
  })
})
