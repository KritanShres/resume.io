import { Check, Palette } from 'lucide-react';
import React, { useState } from 'react'

const ColorPicker = ({ selectedColor, onChange }) => {
  const colors = [
    { name: "Blue", value: "#3B82F6" },
    { name: "Indigo", value: "#6366F1" },
    { name: "Purple", value: "#8B5CF6" },
    { name: "Green", value: "#10B981" },
    { name: "Red", value: "#EF4444" },
    { name: "Orange", value: "#F97316" },
    { name: "Teal", value: "#14B8A6" },
    { name: "Pink", value: "#EC4899" },
    { name: "Gray", value: "#6B7280" },
    { name: "Black", value: "#000000" }
  ];

  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='relative'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='flex items-center gap-1 text-sm text-orange-600 bg-linear-to-br from-orange-50 to-orange-100 ring-orange-300 hover:ring transition-all px-3 py-2 rounded-lg'
      >
        <Palette size={16} />
        <span className='max-sm:hidden'>Accent</span>
      </button>

      {isOpen && (
        <div className='grid grid-cols-4 w-60 gap-2 absolute top-full left-0 right-0 p-3 mt-2 z-10 bg-white rounded-xl border border-slate-200 shadow-sm'>
          {colors.map((color) => (
            <div
              key={color.value}
              className='relative cursor-pointer group flex flex-col items-center'
              onClick={() => { onChange(color.value); setIsOpen(false) }}
            >
              <div
                className='w-10 h-10 rounded-full border-2 border-transparent group-hover:border-black/25 flex items-center justify-center'
                style={{ backgroundColor: color.value }}
              >
                {selectedColor === color.value && (
                  <div className='flex items-center justify-center'>
                    <Check className='size-5 text-white' />
                  </div>
                )}
              </div>
              <p className='text-xs text-center mt-1 text-slate-500'>{color.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ColorPicker