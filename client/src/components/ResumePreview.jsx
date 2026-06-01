import { forwardRef, React } from 'react'
import ModernTemplate from "./templates/ModernTemplate.jsx"
import ClassicTemplate from './templates/ClassicTemplate'
import MinimalTemplate from "./templates/MinimalTemplate.jsx"
import MinimalImageTemplate from "./templates/MinimalImageTemplate.jsx"

const ResumePreview = forwardRef(({ data, template, accentColor, classes = "" }, ref) => {
  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={data} accentColor={accentColor} />
      case "minimal":
        return <MinimalTemplate data={data} accentColor={accentColor} />
      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={accentColor} />
      default:
        return <ClassicTemplate data={data} accentColor={accentColor} />
    }
  }

  return (
    <div ref={ref} className='w-full bg-gray-100'>
      <div id="resume-preview" className="border border-gray-200 print:shadow-none print:border-none">
        {renderTemplate()}
      </div>
    </div>
  )
})


export default ResumePreview