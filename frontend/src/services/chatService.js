function getChatEndpoint() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL?.trim()

  if (!baseUrl) {
    throw new Error('VITE_API_BASE_URL is not configured for the portfolio chatbot.')
  }

  return `${baseUrl.replace(/\/+$/, '')}/chat`
}

export async function sendChatMessage(question) {
  const normalizedQuestion = typeof question === 'string' ? question.trim() : ''

  if (!normalizedQuestion) {
    throw new Error('Enter a question before sending a message.')
  }

  const endpoint = getChatEndpoint()
  let response

  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: normalizedQuestion }),
    })
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        'Could not connect to the portfolio chatbot. Check that the backend is running and try again.',
        { cause: error },
      )
    }

    throw error
  }

  let payload

  try {
    payload = await response.json()
  } catch (error) {
    throw new Error(
      `The chatbot returned an invalid response (HTTP ${response.status}).`,
      { cause: error },
    )
  }

  if (!response.ok) {
    const detail = typeof payload?.detail === 'string' ? payload.detail : ''
    const message = detail || `The chatbot request failed (HTTP ${response.status}).`
    throw new Error(message)
  }

  const answer = typeof payload?.answer === 'string' ? payload.answer.trim() : ''
  const model = typeof payload?.model === 'string' ? payload.model.trim() : ''

  if (!answer || !model) {
    throw new Error('The chatbot response is missing a valid answer or model.')
  }

  return { answer, model }
}
