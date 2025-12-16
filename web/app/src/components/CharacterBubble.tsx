// CharacterBubble.tsx
type CharacterBubbleProps = {
  message: string
}

export default function CharacterBubble({ message }: CharacterBubbleProps) {
  const visible = Boolean(message)

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.25s ease',
        position: 'relative',
      }}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: 12,
          padding: '10px 16px',
          border: '1px solid #d0c2a0',
          maxWidth: 220,
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          position: 'relative',
        }}
      >
        {/* ▼ 外側（三角の縁線） */}
        <div
          style={{
            position: 'absolute',
            right: -12,
            top: 12,
            width: 0,
            height: 0,
            borderTop: '21px solid transparent',
            borderBottom: '6px solid transparent',
            borderLeft: '12px solid #d0c2a0',
          }}
        />

        {/* ▼ 内側（三角の白い本体） */}
        <div
          style={{
            position: 'absolute',
            right: -10,
            top: 13,
            width: 0,
            height: 0,
            borderTop: '20px solid transparent',
            borderBottom: '5px solid transparent',
            borderLeft: '10px solid #ffffff',
          }}
        />

        {message}
      </div>
    </div>
  )
}
