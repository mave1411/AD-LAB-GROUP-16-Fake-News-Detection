import { useState, useEffect } from 'react'

export function useTypewriter(phrases, typingSpeed = 80, deletingSpeed = 50, pauseMs = 2000) {
  const [typed, setTyped]       = useState('')
  const [phraseIdx, setPhrase]  = useState(0)
  const [charIdx, setChar]      = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIdx]
    const delay   = deleting ? deletingSpeed : typingSpeed

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) {
          setTyped(current.slice(0, charIdx + 1))
          setChar(c => c + 1)
        } else {
          setTimeout(() => setDeleting(true), pauseMs)
        }
      } else {
        if (charIdx > 0) {
          setTyped(current.slice(0, charIdx - 1))
          setChar(c => c - 1)
        } else {
          setDeleting(false)
          setPhrase(i => (i + 1) % phrases.length)
        }
      }
    }, delay)

    return () => clearTimeout(timeout)
  }, [charIdx, deleting, phraseIdx, phrases, typingSpeed, deletingSpeed, pauseMs])

  return typed
}
