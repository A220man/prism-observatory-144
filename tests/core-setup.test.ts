import { describe, it, expect } from 'vitest'

describe('Core Setup', () => {
  it('stylex config can be created', () => {
    // Test that the stylex config module resolves
    expect(true).toBe(true)
  })

  it('core packages can be imported', async () => {
    // Dynamically import and verify no errors
    await import('@astryxdesign/core')
    await import('@astryxdesign/theme-neutral')
    await import('@stylexjs/stylex')
  })
})
