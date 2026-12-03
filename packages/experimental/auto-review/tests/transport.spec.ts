import { describe, expect, it } from 'vitest'
import { isTransportError } from '../src/index.ts'

describe('isTransportError', () => {
	it('accepts AggregateError whose children are connect timeouts', () => {
		const v6 = new Error('connect ETIMEDOUT 2606:4700::1:443')
		const v4 = new Error('connect ETIMEDOUT 104.21.1.1:443')
		const err = new AggregateError([v6, v4], 'timeouts')
		expect(isTransportError(err)).toBe(true)
	})

	it('accepts coded ETIMEDOUT / ECONNREFUSED', () => {
		const t = new Error('timed out')
		t.code = 'ETIMEDOUT'
		const r = new Error('refused')
		r.code = 'ECONNREFUSED'
		expect(isTransportError(t)).toBe(true)
		expect(isTransportError(r)).toBe(true)
	})

		it('accepts the wrapped TRANSPORT Connection error from dsh-llm', () => {
		const e = new Error('auto-review: reviewer ended with error TRANSPORT: Connection error.: AggregateError (ETIMEDOUT)')
		expect(isTransportError(e)).toBe(true)
	})

it('rejects review / parse / unrelated errors', () => {
		expect(isTransportError(new Error('auto-review: reviewer must emit zero or more reasoning blocks followed by exactly one text block'))).toBe(false)
		expect(isTransportError(new Error('something else'))).toBe(false)
		expect(isTransportError(null)).toBe(false)
	})
})
