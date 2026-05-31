// PersonalInfo.jsx
import { Briefcase, Globe, Mail, MapPin, Phone, User} from 'lucide-react'
import React from 'react'

const PersonalInfo = ({ data, onChange, removeBackGround, setRemoveBackground }) => {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value })
  }

  const fields = [
    {key: "full_name", label: "Full Name", icon: User, type: "text", required: true},
    {key: "email", label: "Email", icon: Mail, type: "email", required: true},
    {key: "phone", label: "Phone Number", icon: Phone, type: "tel"},
    {key: "location", label: "Location", icon: MapPin, type: "text"},
    {key: "profession", label: "Profession", icon: Briefcase, type: "text"},
    {key: "linkedin", label: "LinkedIN Profile", icon: Globe, type: "url"},
    {key: "website", label: "Personal Website", icon: Globe, type: "url"},
  ]

  return (
    <div>
      <h3 className='text-lg font-semibold text-slate-800'>Personal Information</h3>
      <p className='text-sm text-slate-400'>Get started with the personal information</p>

      <div className='flex items-center gap-2'>
        <label>
          {data.image ? (
            <img
              src={typeof data.image === 'string' ? data.image : URL.createObjectURL(data.image)}
              alt="user-image" className='w-16 h-16 rounded-full object-cover mt-5 ring-2 ring-orange-200'
            />
          ) : (
            <div className='inline-flex items-center gap-2 mt-5 text-slate-500 hover:text-orange-500 transition-colors cursor-pointer'>
              <User className='size-10 p-2.5 border border-slate-200 rounded-full' />
              Upload user image
            </div>
          )}
          <input
            type="file"
            accept='image/jpeg, image/png'
            className='hidden'
            onChange={(e) => handleChange("image", e.target.files[0])}
          />
        </label>

        {typeof data.image === 'object' && (
          <div className='flex flex-col gap-1 pl-4 text-sm'>
            <p className='text-slate-600'>Remove Background</p>
            <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
              <input
                type="checkbox"
                className='sr-only peer'
                onChange={() => setRemoveBackground(prev => !prev)}
                checked={removeBackGround}
              />
              <div className='w-9 h-5 bg-slate-200 rounded-full peer peer-checked:bg-orange-500 transition-colors duration-200' />
              <span className='dot absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4' />
            </label>
          </div>
        )}
      </div>

      {fields.map((field) => {
        const Icon = field.icon;
        return (
          <div key={field.key} className='space-y-1 mt-5'>
            <label htmlFor="" className='flex items-center gap-2 text-sm font-medium text-slate-500'>
              <Icon className="size-4" />
              {field.label}
              {field.required && <span className='text-orange-500'>*</span>}
            </label>
            <input
              type={field.type}
              value={data[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              className='mt-1 w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-100 focus:border-orange-400 outline-none transition-colors text-sm text-slate-700 placeholder-slate-300'
              placeholder={`Enter your ${field.label.toLowerCase()}`}
              required={field.required}
            />
          </div>
        )
      })}
    </div>
  )
}

export default PersonalInfo