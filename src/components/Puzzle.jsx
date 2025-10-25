import React, { useEffect, useMemo, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SIZE = 3
const N = SIZE * SIZE

function isSolvable(arr) {
  const a = arr.filter(x => x !== 0)
  let inv = 0
  for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j < a.length; j++) {
      if (a[i] > a[j]) inv++
    }
  }
  return inv % 2 === 0
}

function shuffledTiles() {
  let arr
  do {
    arr = Array.from({ length: N }, (_, i) => i)
      .sort(() => Math.random() - 0.5)
  } while (!isSolvable(arr) || isSolved(arr))
  return arr
}

function isSolved(arr) {
  for (let i = 0; i < N - 1; i++) if (arr[i] !== i + 1) return false
  return arr[N - 1] === 0
}

export default function Puzzle() {
  const [tiles, setTiles] = useState(() => shuffledTiles())
  const [moves, setMoves] = useState(0)
  const [won, setWon] = useState(false)

  useEffect(() => { setWon(isSolved(tiles)) }, [tiles])
  const emptyIndex = useMemo(() => tiles.indexOf(0), [tiles])

  const canMove = useCallback((index) => {
    const r1 = Math.floor(index / SIZE)
    const c1 = index % SIZE
    const r2 = Math.floor(emptyIndex / SIZE)
    const c2 = emptyIndex % SIZE
    return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1
  }, [emptyIndex])

  const moveTile = (index) => {
    if (!canMove(index) || won) return
    const newTiles = tiles.slice()
    newTiles[emptyIndex] = newTiles[index]
    newTiles[index] = 0
    setTiles(newTiles)
    setMoves(m => m + 1)
  }

  const shuffle = () => { setTiles(shuffledTiles()); setMoves(0); setWon(false) }
  const reset = () => { const solved = Array.from({ length: N }, (_, i) => (i + 1) % N); setTiles(solved); setMoves(0); setWon(true) }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'r') shuffle(); if (e.code === 'Space') reset() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div><div className="text-sm text-slate-500">Moves</div><div className="text-2xl font-semibold">{moves}</div></div>
        <div className="flex gap-2">
          <button onClick={shuffle} className="px-3 py-2 bg-sky-600 text-white rounded-md shadow-sm hover:brightness-95">Shuffle</button>
          <button onClick={reset} className="px-3 py-2 bg-white border rounded-md">Reset</button>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)`, gap: 10 }}>
        {tiles.map((t, idx) => {
          const isEmpty = t === 0
          return (
            <motion.div key={t === 0 ? 'empty' : t} layout whileHover={{ scale: canMove(idx) && !isEmpty ? 1.05 : 1 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} onClick={() => moveTile(idx)} className={`select-none flex items-center justify-center text-2xl font-medium rounded-lg cursor-pointer ${isEmpty ? 'bg-transparent' : 'bg-gradient-to-br from-white to-slate-100'}`} style={{ height: 120, border: '1px solid rgba(15,23,42,0.06)' }}>{!isEmpty && <span className="text-slate-800">{t}</span>}</motion.div>
          )
        })}
      </div>

      <AnimatePresence>
        {won && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 p-4 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-800">
            🎉 You solved the puzzle!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}