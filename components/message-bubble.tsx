interface MessageBubbleProps {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export function MessageBubble({
  role,
  content,
}: MessageBubbleProps) {
  const isUser = role === 'user'

  return (
    <div className="flex justify-center">
      <div
        className={`
          w-full rounded-lg px-4 py-3
          text-sm leading-relaxed whitespace-pre-wrap
          ${isUser
            ? 'bg-muted'
            : 'bg-background border'}
        `}
      >
        {content}
      </div>
    </div>
  )
}
