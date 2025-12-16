// hooks/useCharacterMessage.ts
import { useState } from 'react'
import { CharacterLine } from '../utils/characterMessages'

export type CharacterAction = 'plant' | 'water' | 'harvest' | 'login' | 'empty' | 'error'

export function useCharacterMessage() {
  const [message, setMessage] = useState('')

  function speak(action: CharacterAction) {
    const line = CharacterLine(action)
    setMessage(line)
  }

  return {
    message,
    speak,
  }
}
