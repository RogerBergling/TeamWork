import { describe, expect, it } from 'vitest'
import { screenShareOriginAllowed } from '../src/main/screen-share-policy'

const element = 'https://element.example.com'
const jitsi = 'https://meet.example.com'

describe('screen-share origin policy', () => {
  it('allows the configured Element and Jitsi origins', () => {
    expect(screenShareOriginAllowed(element, [element, jitsi])).toBe(true)
    expect(screenShareOriginAllowed(jitsi, [element, jitsi])).toBe(true)
    expect(
      screenShareOriginAllowed('https://meet.example.com/room/1', [element, jitsi])
    ).toBe(true)
  })

  it('rejects arbitrary widget, redirect and non-http origins', () => {
    expect(screenShareOriginAllowed('https://widget.example.com', [element, jitsi])).toBe(
      false
    )
    expect(screenShareOriginAllowed('https://evil.example.com', [element, jitsi])).toBe(
      false
    )
    expect(screenShareOriginAllowed('file:///tmp/fake.html', [element, jitsi])).toBe(false)
    expect(screenShareOriginAllowed(null, [element, jitsi])).toBe(false)
    expect(screenShareOriginAllowed(element, [null, undefined])).toBe(false)
  })
})
