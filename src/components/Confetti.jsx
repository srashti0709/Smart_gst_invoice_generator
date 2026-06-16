import { useEffect, useState } from 'react'

const CONFETTI_COLORS = ['#2563EB', '#7C3AED', '#EC4899', '#10B981', '#F59E0B', '#3B82F6', '#EF4444']
const SHAPES = ['square', 'circle', 'triangle']

function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

export default function Confetti({ active, onComplete }) {
  const [pieces, setPieces] = useState([])

  useEffect(() => {
    if (!active) {
      setPieces([])
      return
    }

    const newPieces = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: randomBetween(0, 100),
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      size: randomBetween(6, 14),
      duration: randomBetween(1.5, 3.5),
      delay: randomBetween(0, 0.8),
      rotation: randomBetween(0, 360),
      drift: randomBetween(-40, 40),
    }))

    setPieces(newPieces)

    const timer = setTimeout(() => {
      setPieces([])
      onComplete?.()
    }, 4000)

    return () => clearTimeout(timer)
  }, [active, onComplete])

  if (pieces.length === 0) return null

  return (
    <div className="confetti-container" aria-hidden="true">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            width: `${piece.size}px`,
            height: piece.shape === 'circle' ? `${piece.size}px` : `${piece.size * 1.5}px`,
            backgroundColor: piece.color,
            borderRadius: piece.shape === 'circle' ? '50%' : piece.shape === 'triangle' ? '0' : '2px',
            clipPath: piece.shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none',
            animationDuration: `${piece.duration}s`,
            animationDelay: `${piece.delay}s`,
            transform: `rotate(${piece.rotation}deg)`,
            '--drift': `${piece.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
