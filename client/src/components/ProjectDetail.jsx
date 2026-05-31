import { Folder, Plus, Sparkle, Trash2Icon } from 'lucide-react';
import React from 'react'

const ProjectDetail = ({data, onChange}) => {
  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      description: "",
      //   link: ""
    };
    onChange([...data, newProject])
  }

  const removeProject = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated)
  }

  const updateProject = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value }
    onChange(updated);
  }

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Projects</h3>
          <p className='text-sm text-gray-500'>Add your projects</p>
        </div>
        <button
          onClick={addProject}
          className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors'
        >
          <Plus className='size-4' /> Add Project
        </button>
      </div>

      {data.length === 0 ? (
        <div className='text-center py-8 text-gray-500'>
          <Folder className='w-12 h-12 mx-auto mb-3 text-gray-300' />
          <p>No project added yet.</p>
          <p>Click "Add Project" to get started</p>
        </div>
      ) : (
        <div className='space-y-4'>
          {data.map((project, index) => (
            <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
              <div className='flex justify-between items-start'>
                <h4>project #{index + 1}</h4>
                <button onClick={() => removeProject(index)}  className='text-red-500 hover:text-red-700 transition-colors' >
                  <Trash2Icon className='size-4' />
                </button>
              </div>

              <div className='grid md:grid-cols-2 gap-3'>
                <input value={project.name || ""} onChange={(e) => updateProject(index, "name", e.target.value)} type="text" placeholder='Project Name' className='px-3 py-2 text-sm rounded-lg border border-gray-200' />
                <input value={project.type || ""} onChange={(e) => updateProject(index, "type", e.target.value)} type="text" placeholder='Project Type' className='px-3 py-2 text-sm rounded-lg border border-gray-200' />
              </div>

              <div className='space-y-2'>
                <div className='flex items-center justify-between'>
                  <label className='text-sm font-medium text-gray-700'>Project Description</label>
                  <button className='flex items-center gap-1 px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>
                    <Sparkle className='w-3 h-3' /> AI Enhance
                  </button>
                </div>
                <textarea
                rows={4}
                value={project.description || ""}
                onChange={(e) => updateProject(index, "description", e.target.value)}
                className='w-full text-sm px-3 py-2 rounded-lg resize-none border border-gray-200'
                placeholder='Describe your project description here.'
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProjectDetail
