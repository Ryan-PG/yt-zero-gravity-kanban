'use client'

import { useState } from 'react'
import { addTask, updateTaskStatus, deleteTask, deleteAllDone } from '@/app/actions'
import { Trash2, RotateCcw, Plus, X, List } from 'lucide-react'

export default function UIOverlay({ tasks }) {
  const [text, setText] = useState('')
  const [isUrgent, setIsUrgent] = useState(false)
  const [showDone, setShowDone] = useState(false)

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    await addTask(text, isUrgent)
    setText('')
    setIsUrgent(false)
  }

  const doneTasks = tasks.filter(t => t.status === 'done')

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-6">
      {/* Header / Add Task */}
      <div className="pointer-events-auto flex flex-col gap-4 items-start">
        <h1 className="text-4xl font-bold tracking-tighter">Zero-Gravity Kanban</h1>

        <form onSubmit={handleAdd} className="flex gap-2 items-center bg-white border-2 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="New Task..."
            className="outline-none font-bold text-lg px-2 w-64 bg-transparent"
          />
          <label className="flex items-center gap-1 cursor-pointer select-none border-l-2 border-black pl-2">
            <input
              type="checkbox"
              checked={isUrgent}
              onChange={(e) => setIsUrgent(e.target.checked)}
              className="accent-black w-4 h-4"
            />
            <span className={`font-bold ${isUrgent ? 'text-red-600' : 'text-black'}`}>Urgent!</span>
          </label>
          <button type="submit" className="bg-black text-white p-2 hover:bg-gray-800 transition-colors">
            <Plus size={24} />
          </button>
        </form>
      </div>

      {/* Done Tasks Toggle */}
      <div className="pointer-events-auto self-end">
        <button
          onClick={() => setShowDone(true)}
          className="bg-white border-2 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 font-bold hover:translate-y-1 hover:shadow-none transition-all"
        >
          <List />
          Done Tasks ({doneTasks.length})
        </button>
      </div>

      {/* Done Tasks Drawer */}
      {showDone && (
        <div className="absolute inset-y-0 right-0 w-96 bg-white border-l-4 border-black shadow-[-10px_0px_20px_rgba(0,0,0,0.1)] pointer-events-auto flex flex-col transition-transform">
          <div className="p-6 border-b-4 border-black flex justify-between items-center bg-gray-100">
            <h2 className="text-2xl font-bold">Done Space</h2>
            <button onClick={() => setShowDone(false)} className="hover:bg-gray-300 p-1 rounded">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {doneTasks.length === 0 && (
              <p className="text-gray-500 italic text-center">No tasks floating here yet.</p>
            )}

            {doneTasks.map(task => (
              <div key={task.id} className="border-2 border-black p-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center bg-white">
                <span className="font-bold line-through text-gray-500">{task.text}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateTaskStatus(task.id, 'active')}
                    className="p-1 hover:bg-gray-200 border border-black rounded"
                    title="Undo (Fall back down)"
                  >
                    <RotateCcw size={16} />
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-1 hover:bg-red-100 text-red-600 border border-black rounded"
                    title="Delete Permanently"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 border-t-4 border-black bg-gray-100">
            <button
              onClick={() => deleteAllDone()}
              className="w-full bg-red-600 text-white font-bold py-3 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all flex justify-center gap-2"
            >
              <Trash2 />
              Incinerate All
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
