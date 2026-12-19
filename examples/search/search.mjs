/**
 * Create one search handler per input. The supplied lookup returns a promise.
 * Only the latest input can publish a result, even if requests finish out of order.
 */
export function createSearch(lookup, render) {
  let revision = 0

  return async function search(input) {
    // Clearing the field must also invalidate any pending request.
    const current = ++revision
    const query = input.trim()
    if (!query) {
      render({ status: 'idle' })
      return
    }

    render({ status: 'loading', query })
    let results
    try {
      results = await lookup(query)
    } catch (error) {
      if (current === revision) render({ status: 'error', query, error })
      return
    }

    if (current === revision) render({ status: 'ready', query, results })
  }
}
