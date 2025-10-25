import React from 'react'
import Puzzle from './components/Puzzle'

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full">
        <header className="mb-6">
          <h1 className="text-3xl font-extrabold text-slate-800">8-Tile Sliding Puzzle</h1>
          <p className="mt-1 text-slate-500">A responsive, animated 3×3 sliding puzzle built with React, Tailwind and Framer Motion.</p>
        </header>

        <main>
          <Puzzle />
        </main>

        <footer className="mt-6 text-xs text-slate-400">Press <kbd className="px-2 py-1 rounded bg-white border">R</kbd> to shuffle, <kbd className="px-2 py-1 rounded bg-white border">Space</kbd> to reset.</footer>
      </div>
    </div>
  )
}