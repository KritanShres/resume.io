// ResumeBuilder.jsx
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ActivitySquare, ArrowLeftIcon, Briefcase, ChevronLeft, ChevronRight, DownloadIcon, EyeIcon, EyeOffIcon, FileText, FolderIcon, GraduationCap, Share2Icon, Sparkle, User } from 'lucide-react'
import PersonalInfo from '../components/PersonalInfo'
import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'
import ColorPicker from '../components/ColorPicker'
import ProfessionalSummary from '../components/ProfessionalSummary'
import Experience from '../components/Experience'
import Education from '../components/Education'
import ProjectDetail from '../components/ProjectDetail'
import Skills from '../components/Skills'
import { useSelector } from 'react-redux'
import api from '../configs/api.js'
import toast from 'react-hot-toast'
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print'

const ResumeBuilder = () => {
  const { resumeId } = useParams()
  const {token} = useSelector(state => state.auth)
  const saveTimeoutRef = useRef(null)
  const resumeRef = useRef()

  const [resumeData, setResumeData] = useState({
    _id: "",
    title: "",
    personal_info: {},
    professional_summary: "",
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: "classic",
    accent_color: "#3B82F6",
    public: false
  })
  const [activeSectionIndex, setActiveSectionIndex] = useState(0)
  const [removeBackground, setRemoveBackground] = useState(false)

  const sections = [
    { id: "personal", name: "Personal Info", icon: User },
    { id: "summary", name: "Summary", icon: FileText },
    { id: "experience", name: "Experience", icon: Briefcase },
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "projects", name: "Projects", icon: FolderIcon },
    { id: "skills", name: "Skills", icon: Sparkle },
  ]

  const loadExistingResume = async () => {
    try {
      const {data} = await api.get(`/api/resumes/get/${resumeId}`, {withCredentials: true})
      if(data.resume){
        setResumeData(data.resume)
        document.title = data.resume.title;
      }
    } catch (error) {
       console.log(error.message)
    }
  }

  const activeSection = sections[activeSectionIndex]

  const changeResumeVisibility = async () => {
    try {
      const formData = new FormData()
      formData.append("resumeId", resumeId)
      formData.append("resumeData", JSON.stringify({public: !resumeData.public}))

      const {data} = await api.put('/api/resumes/update', formData, {withCredentials: true})

      setResumeData({...resumeData, public: !resumeData.public})
      toast.success(data.message)
    } catch (error) {
      console.error("Error saving resume: ", error)
    }
  }

  const handleShare = () => {
    const frontEndUrl = window.location.href.split('/app/')[0]
    const resumeUrl = frontEndUrl + '/view/' + resumeId  // ✅ fixed casing

    if (navigator.share) {
      navigator.share({ url: resumeUrl, text: "My resume" })
    } else {
      navigator.clipboard.writeText(resumeUrl).then(() => {
        alert('Link copied to clipboard!')
      }).catch(() => {
        alert('Share link: ' + resumeUrl)
      })
    }
  }

  const saveResume = async () => { 
    try {
      let updatedResumeData = structuredClone(resumeData)

      if (typeof resumeData.personal_info.image === 'object'){ 
        delete updatedResumeData.personal_info.image
      }

      const formData = new FormData();

      formData.append("resumeId", resumeId)
      formData.append('resumeData', JSON.stringify(updatedResumeData))
      removeBackground && formData.append("removeBackground", "yes")
      typeof resumeData.personal_info.image === "object" && formData.append("image", resumeData.personal_info.image)
      
      const {data} = await api.put('/api/resumes/update', formData, {withCredentials: true})
      setResumeData(data.resume) 

      setResumeData(data.resume) 
      toast.success(data.message)
    } catch (error) {
      console.log("Error saving resume: ", error)
    }
  }

  const debouncedSave = () => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
    saveTimeoutRef.current = setTimeout(() => {
      toast.promise(saveResume(), {
        loading: 'Saving...',
        error: 'Failed to save'
      })
    }, 1000) 
  }

  const reactToPrintDownload = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: resumeData.title || 'resume'
  })

  useEffect(() => {
    loadExistingResume()
  }, [])

  return (
    <div>
      <div className='max-w-7xl mx-auto px-4 py-6' >
        <Link to={'/app'} className='inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all'>
          <ArrowLeftIcon className='size-4' /> Back to Dashboard
        </Link>
      </div>

      <div className='max-w-7xl mx-auto px-4 pb-8'>
        <div className='grid lg:grid-cols-12 gap-8'>
          <div className='relative lg:col-span-5 rounded-lg overflow-hidden' >
            {/* Left Section */}
            <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1'>
              <hr className='absolute top-0 left-0 right-0 h-1 border-none bg-gray-200' />

              <hr
                className='absolute top-0 left-0 h-1 border-none bg-green-500 transition-all duration-300'style={{ width: `${activeSectionIndex * 100 / (sections.length - 1)}%` }}/>

              {/* Section Navigation */}
              <div className='flex justify-between items-center mb-6 border-b border-gray-300 py-1'>
                <div className='flex items-center gap-2'>
                  <TemplateSelector selectedTemplate={resumeData.template} onChange={(template)=>setResumeData(prev => ({...prev, template}))}/>
                  <ColorPicker selectedColor={resumeData.accent_color} onChange={(color)=>setResumeData(prev => ({...prev, accent_color: color}))}/>
                </div>
                <div className='flex items-center'>
                  {activeSectionIndex !== 0 && (
                    <button
                      onClick={() => setActiveSectionIndex(prev => Math.max(prev - 1, 0))}
                      disabled={activeSectionIndex === 0}
                      className='flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all'
                    >
                      <ChevronLeft className='size-4' /> Previous
                    </button>
                  )}
                  <button
                    onClick={() => setActiveSectionIndex(prev => Math.min(prev + 1, sections.length - 1))}
                    disabled={activeSectionIndex === sections.length - 1}
                    className={`flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all ${activeSectionIndex === sections.length - 1 && 'opacity-50'}`}
                  >
                    Next <ChevronRight className='size-4' />
                  </button>
                </div>
              </div>

              <div className='space-y-6'>
                {activeSection.id === 'personal' && (
                  <PersonalInfo
                    data={resumeData.personal_info}
                    onChange={(data) => setResumeData(prev => ({ ...prev, personal_info: data }))}
                    removeBackGround={removeBackground}
                    setRemoveBackground={setRemoveBackground}
                  />
                )}

                {activeSection.id === 'summary' && (
                  <ProfessionalSummary data = {resumeData.professional_summary} onChange={(data) => setResumeData(prev => ({...prev, professional_summary: data}))} setResumeData={setResumeData}/>
                )}

                {activeSection.id === 'experience' && (
                  <Experience data = {resumeData.experience} onChange={(data) => setResumeData(prev => ({...prev, experience:data}))}/>
                )}

                {activeSection.id === 'education' && (
                  <Education data = {resumeData.education} onChange={(data) => setResumeData(prev => ({...prev, education:data}))}/>
                )}

                {activeSection.id === 'projects' && (
                  <ProjectDetail data = {resumeData.project} onChange={(data) => setResumeData(prev => ({...prev, project:data}))}/>
                )}

                {activeSection.id === 'skills' && (
                  <Skills data = {resumeData.skills} onChange={(data) => setResumeData(prev => ({...prev, skills:data}))}/>
                )}
              </div>

              <button onClick={debouncedSave} className='bg-linear-to-br from-green-100 to-green-200 ring-green-300 text-green-600 ring hover:ring-green-400 transition-all rounded-md px-6 py-2 mt-6 text-shadow-mauve-900'>
                Save Changes
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className='lg:col-span-7 max-lg:mt-6'>
            <div className='relative w-full'>

              {/* Action Buttons */}
              <div className='flex items-center justify-end gap-2 mb-3'>

                {resumeData.public && (
                  <button
                    onClick={handleShare}
                    className='flex items-center gap-2 p-2 px-4 text-xs bg-linear-to-br from-blue-100 to-blue-200 text-blue-600 rounded-lg ring ring-blue-300 hover:ring-blue-400 transition-colors'
                  >
                    <Share2Icon className='size-4' />
                    Share
                  </button>
                )}

                <button
                  onClick={changeResumeVisibility}
                  className='flex items-center gap-2 px-4 py-2 text-xs bg-linear-to-br from-gray-100 to-gray-200 text-gray-600 rounded-lg ring ring-gray-300 hover:ring-gray-400 transition-colors'
                >
                  {resumeData.public
                    ? <><EyeIcon className='size-4' /> Public</>
                    : <><EyeOffIcon className='size-4' /> Private</>
                  }
                </button>

                <button
                  onClick={reactToPrintDownload}
                  className='flex items-center gap-2 px-6 py-2 text-xs bg-linear-to-br from-green-100 to-green-200 text-green-600 rounded-lg ring ring-green-300 hover:ring-green-400 transition-colors'
                >
                  <DownloadIcon className='size-4' /> Download
                </button>
              </div>

              <ResumePreview
                ref ={resumeRef}
                data={resumeData}
                template={resumeData.template}
                accentColor={resumeData.accent_color}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder