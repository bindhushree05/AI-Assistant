const express = require('express')
const requireAuth = require('../middleware/requireAuth')

const router = express.Router()
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash'

router.post('/', requireAuth, async (req, res) => {
  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : ''

  if (!question) {
    return res.status(400).json({ message: 'Please enter a question.' })
  }

  if (question.length > 500) {
    return res.status(400).json({ message: 'Questions must be 500 characters or fewer.' })
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ message: 'Chat is not configured yet. Add GEMINI_API_KEY to the server environment.' })
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: 'You are Study Mate AI, a helpful study assistant. Explain ideas clearly, accurately, and at an appropriate level for a student.' }],
          },
          contents: [{ role: 'user', parts: [{ text: question }] }],
          generationConfig: { maxOutputTokens: 800 },
        }),
      }
    )

    const result = await response.json().catch(() => ({}))
    if (!response.ok) {
      console.error('Gemini API error:', result.error?.message || response.status)
      return res.status(502).json({ message: 'The AI service could not answer right now. Please try again.' })
    }

    const answer = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || '')
      .join('')
      .trim()

    if (!answer) {
      return res.status(502).json({ message: 'The AI service returned an empty answer. Please try again.' })
    }

    return res.json({ answer })
  } catch (error) {
    console.error('Chat request failed:', error.message)
    return res.status(502).json({ message: 'Could not reach the AI service. Please try again.' })
  }
})

module.exports = router
