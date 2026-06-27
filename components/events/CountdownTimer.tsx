'use client'

import { useState, useEffect } from 'react'

function calcTimeLeft(target: string) {
  const diff = new Date(target).getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft(targetDate))

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft(targetDate))
    }, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  if (!timeLeft) return <p className="text-gray-400 mt-4">開催済み</p>

  const units = [
    { label: '日', value: timeLeft.days },
    { label: '時間', value: timeLeft.hours },
    { label: '分', value: timeLeft.minutes },
    { label: '秒', value: timeLeft.seconds },
  ]

  return (
    <div className="flex justify-center gap-4 mt-4">
      {units.map(u => (
        <div key={u.label} className="text-center">
          <span className="text-3xl font-bold tabular-nums">{String(u.value).padStart(2, '0')}</span>
          <p className="text-xs text-gray-400 mt-1">{u.label}</p>
        </div>
      ))}
    </div>
  )
}
