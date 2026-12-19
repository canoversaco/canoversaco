import test from 'node:test'
import assert from 'node:assert/strict'
import { createSearch } from './search.mjs'

// Control completion order directly, without timers or network requests.
function setup() {
  const requests = []
  const states = []
  const search = createSearch(query => {
    const request = Promise.withResolvers()
    requests.push({ query, ...request })
    return request.promise
  }, state => states.push(state))
  return { search, requests, states }
}

test('a late response cannot overwrite a more specific search', async () => {
  const { search, requests, states } = setup()
  const first = search('es')
  const second = search('essen')
  requests[1].resolve(['Essen'])
  await second
  requests[0].resolve(['Essen', 'Espoo'])
  await first

  assert.deepEqual(states, [
    { status: 'loading', query: 'es' },
    { status: 'loading', query: 'essen' },
    { status: 'ready', query: 'essen', results: ['Essen'] },
  ])
})

test('an old error leaves the current request in its loading state', async () => {
  const { search, requests, states } = setup()
  const first = search('e')
  const second = search('es')
  requests[0].reject(new Error('Timeout'))
  await first
  assert.deepEqual(states.at(-1), { status: 'loading', query: 'es' })
  requests[1].resolve([])
  await second
  assert.deepEqual(states.at(-1), { status: 'ready', query: 'es', results: [] })
})

test('clearing the input invalidates pending work without another lookup', async () => {
  const { search, requests, states } = setup()
  const pending = search('essen')
  await search('  ')
  assert.equal(requests.length, 1)
  requests[0].resolve(['Essen'])
  await pending
  assert.deepEqual(states.at(-1), { status: 'idle' })
})

test('two requests for the same text still have distinct identities', async () => {
  const { search, requests, states } = setup()
  const first = search('essen')
  const retry = search('essen')
  requests[1].resolve(['New'])
  await retry
  requests[0].resolve(['Old'])
  await first
  assert.deepEqual(states.at(-1).results, ['New'])
})

test('a failure of the latest search is visible', async () => {
  const { search, requests, states } = setup()
  const pending = search('  essen  ')
  assert.equal(requests[0].query, 'essen')
  const error = new Error('Offline')
  requests[0].reject(error)
  await pending
  assert.deepEqual(states.at(-1), { status: 'error', query: 'essen', error })
})
