import { describe, expect, it } from 'vitest'
import { FORCE_CLOSED, isClosed } from './closed'

describe('isClosed', () => {
  it('follows the manual switch, whichever way it is set', () => {
    expect(isClosed()).toBe(FORCE_CLOSED)
  })
})
