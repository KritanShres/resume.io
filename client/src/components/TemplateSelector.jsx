import { Check, Layout } from 'lucide-react';
import React, { useState } from 'react'

const TemplateSelector = ({ selectedTemplate, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const templates = [
    {
      id: "classic",
      name: "Classic",
      preview: "A clean traditional resume format with clear sections and professional typography"
    },
    {
      id: "modern",
      name: "Modern",
      preview: "Sleek design with strategic use of color and modern font choices"
    },
    {
      id: "minimal-image",
      name: "Minimal Image",
      preview: "Minimal design with a single image and clean typography"
    },
    {
      id: "minimal",
      name: "Minimal",
      preview: "Ultra-clean design that puts your content front and center"
    }
  ]

  return (
    <div className='relative'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='flex items-center gap-1 text-sm text-orange-600 bg-linear-to-br from-orange-50 to-orange-100 ring-orange-300 hover:ring transition-all px-3 py-2 rounded-lg'
      >
        <Layout size={16} />
        <span className='max-sm:hidden'>Template</span>
      </button>

      {isOpen && (
        <div className='absolute top-full w-xs p-3 mt-2 space-y-3 z-10 bg-white rounded-xl border border-slate-200 shadow-sm'>
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => { onChange(template.id); setIsOpen(false) }}
              className={`relative p-3 border rounded-lg cursor-pointer transition-all ${selectedTemplate === template.id ? "border-orange-400 bg-orange-50" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}
            >
              {selectedTemplate === template.id && (
                <div className='absolute top-2 right-2 bg-orange-500 rounded-full p-0.5'>
                  <Check className='w-3 h-3 text-white' />
                </div>
              )}
              <div className='space-y-1'>
                <h4 className='font-medium text-slate-700'>{template.name}</h4>
                <div className='mt-2 p-2 bg-orange-50 rounded text-xs text-slate-400 italic'>{template.preview}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TemplateSelector