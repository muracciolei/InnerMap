import { SYSTEM_PROMPT } from './systemPrompt.js'

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-6'

export async function sendMessage(apiKey, messages) {
  const response = await fetch(CLAUDE_API_URL, {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    const status = response.status
    if (status === 401) throw new Error('INVALID_KEY')
    if (status === 429) throw new Error('RATE_LIMIT')
    throw new Error(err?.error?.message || `API error ${status}`)
  }

  const data = await response.json()
  const raw = data.content?.[0]?.text ?? ''

  try {
    return JSON.parse(raw)
  } catch {
    const match = raw.match(/\{[\s\S]*\}/)
    if (match) return JSON.parse(match[0])
    throw new Error('PARSE_ERROR')
  }
}
