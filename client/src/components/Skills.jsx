import { Plus, Sparkle, X } from 'lucide-react';
import React, { useState } from 'react';

const Skills = ({ data, onChange }) => {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (indexToRemove) => {
    onChange(data.filter((_, index) => index !== indexToRemove)); 
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className='space-y-4'>
      <div className='flex flex-col gap-1'>
        <h3 className='text-lg font-semibold text-gray-900'>Skills</h3>
        <p className='text-sm text-gray-500'>Add your technical and soft skills</p>
      </div>

      <div className='flex gap-2'>
        <input
          type="text"
          placeholder='Enter a skill'
          className='flex-1 px-3 py-2 text-sm'
          onChange={(e) => setNewSkill(e.target.value)}
          value={newSkill}
          onKeyDown={handleKeyPress}
        />
        <button
          onClick={addSkill}
          disabled={!newSkill.trim()} // 
          className='flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50'
        >
          <Plus className='size-4' /> Add
        </button>
      </div>

      {data.length > 0 ? (
        <div className='flex flex-wrap gap-2'>
          {data.map((skill, index) => ( 
            <span key={index} className='flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm'>
              {skill}
              <button
                onClick={() => removeSkill(index)}
                className='ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors'
              >
                <X className='w-3 h-3' />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <div className='text-center py-6 text-gray-500'>
          <Sparkle className='w-10 h-10 mx-auto mb-2 text-gray-300' />
          <p>No skill added yet.</p>
          <p>Add your technical and soft skills above.</p>
        </div>
      )}

      <div className='flex gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800'>
        <span className='font-semibold shrink-0'>Tip:</span>
        <span>Include a mix of technical skills (e.g. React, Python) and soft skills (e.g. Communication, Leadership) to stand out to recruiters.</span>
      </div>
    </div>
  );
};

export default Skills;