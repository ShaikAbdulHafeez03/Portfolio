"use client"

import { useEffect, useState } from "react"

export function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex % words.length]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && text === "") {
      setDeleting(false)
      setWordIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? 40 : 80,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words])

  return (
    <span className={className} aria-label={words.join(", ")}>
      <span className="typing-caret">{text || " "}</span>
    </span>
  )
}
