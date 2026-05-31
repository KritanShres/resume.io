import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { FilePenLineIcon, LoaderCircleIcon, PencilIcon, PlusIcon, TrashIcon, UploadCloudIcon, XIcon } from 'lucide-react';
import { useSelector } from 'react-redux';
import api from '../configs/api.js';
import pdfToText from 'react-pdftotext';
import { setLoading } from '../app/features/authSlice.js';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const {user, token} = useSelector(state => state.auth)
  const colors = [
    "#f97316",
    "#fb923c",
    "#ea580c",
    "#c2410c",
    "#f59e0b",
    "#d97706",
  ];

  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState("");
  const [editResumeId, setEditResumeId] = useState("");
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate();

  const loadAllResumes = async () => {
    try {
      const {data} = await api.get('/api/users/resumes', {withCredentials: true})
      setAllResumes(data.resumes) 
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  const createResume = async (event) => {
    try {
      event.preventDefault()
      const { data } = await api.post('/api/resumes/create', { title }, { withCredentials: true })
      setAllResumes([...allResumes, data.resume])
      setTitle('')
      setShowCreateResume(false)
      navigate(`/app/builder/${data.resume._id}`)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  const uploadResume = async (event) => {
    event.preventDefault();
    setIsLoading(true)
    try {
      const resumeText = await pdfToText(resume)
      const {data} = await api.post('/api/ai/upload-resume', {title, resumeText}, {withCredentials: true})
      setTitle('')
      setResume(null)
      setShowUploadResume(false) 
      navigate(`/app/builder/${data.resumeId}`)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
    setIsLoading(false)
  }

  const editTitle = async (event) => {
    try {
      event.preventDefault()
      const { data } = await api.put('/api/resumes/update', { resumeId: editResumeId, resumeData: { title } }, { withCredentials: true })
      setAllResumes(allResumes.map(resume => 
        resume._id === editResumeId ? { ...resume, title } : resume
      ))
      setTitle('')
      setEditResumeId('')
      toast.success(data.message)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  const deleteResume = async (resumeId) => {
    try{    const confirm = window.confirm('Are you sure you want to delete this resume?')
    if (confirm) {
      const {data} = await api.delete(`/api/resumes/delete/${resumeId}`, {withCredentials: true})
      setAllResumes(allResumes.filter(resume => resume._id || resumeId))
    }}catch(error) { 
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    loadAllResumes()
  }, [])

  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>

      {/* Page Header */}
      <div className='mb-8'>
        {/* <p className='text-xs font-medium text-orange-500 uppercase tracking-widest mb-1'>Dashboard</p> */}
        <h1 className='text-3xl font-semibold text-slate-800'>My Resumes</h1>
        <p className='text-sm text-slate-400 mt-1'>Create, manage and export your resumes</p>
      </div>

      {/* Action Buttons */}
      <div className='flex gap-4 flex-wrap mb-8'>
        {/* Create Resume */}
        <button onClick={() => setShowCreateResume(true)}  className='group flex flex-col items-center justify-center w-36 h-48 rounded-2xl border-2 border-dashed border-orange-200 bg-white hover:border-orange-400 hover:shadow-lg hover:shadow-orange-50 transition-all duration-300 cursor-pointer'>
          <div className='w-11 h-11 rounded-full bg-orange-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300'>
            <PlusIcon className='size-5 text-white' />
          </div>
          <p className='text-sm font-medium text-slate-500 group-hover:text-orange-500 transition-colors duration-300 text-center px-2'>Create Resume</p>
        </button>

        {/* Upload Existing */}
        <button onClick={() => setShowUploadResume(true)}  className='group flex flex-col items-center justify-center w-36 h-48 rounded-2xl border-2 border-dashed border-slate-200 bg-white hover:border-orange-400 hover:shadow-lg hover:shadow-orange-50 transition-all duration-300 cursor-pointer'>
          <div className='w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center mb-3 group-hover:bg-orange-500 transition-colors duration-300'>
            <UploadCloudIcon className='size-5 text-slate-400 group-hover:text-white transition-colors duration-300' />
          </div>
          <p className='text-sm font-medium text-slate-500 group-hover:text-orange-500 transition-colors duration-300 text-center px-2'>
            Upload Resume
          </p>
        </button>
      </div>

      <hr className='border-slate-200 mb-6' />

      {/* Resume Cards Grid */}
      <div className='grid grid-cols-2 sm:flex flex-wrap gap-4'>
        {allResumes.map((resume, index) => {
          const baseColor = colors[index % colors.length];
          return (
            <button key={index} className='relative w-full sm:w-36 h-48 flex flex-col items-center justify-center rounded-2xl gap-2 border group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden'
              onClick={() => navigate(`/app/builder/${resume._id}`)}
              style={{ background: `linear-gradient(145deg, ${baseColor}0d, ${baseColor}30)`, borderColor: baseColor + '30' }}
            >
              {/* Decorative circle */}
              <div className='absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-20' style={{ background: baseColor }} />

              <FilePenLineIcon className='size-7 group-hover:scale-110 transition-transform duration-300 z-10' style={{ color: baseColor }} />
              <p className='text-sm font-medium px-3 text-center z-10 leading-tight' style={{ color: baseColor }}>
                {resume.title}
              </p>
              <p className='absolute bottom-2 text-[11px] text-slate-400 group-hover:text-slate-500 transition-colors px-2'>
                Updated on {new Date(resume.updatedAt).toLocaleDateString()}
              </p>

              {/* Hover actions */}
              <div className='absolute top-1.5 right-1.5 hidden group-hover:flex items-center gap-0.5' onClick={e => e.stopPropagation()}>
                <button className='w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/60 text-slate-500 transition-colors' onClick={() => deleteResume(resume._id)}>
                  <TrashIcon className='size-4' />
                </button>
                <button className='w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/60 text-slate-500 transition-colors' onClick={() => { setEditResumeId(resume._id); setTitle(resume.title); }}>
                  <PencilIcon className='size-4' />
                </button>
              </div>
            </button>
          )
        })}
      </div>

      {/* Create Resume Modal */}
      {showCreateResume && (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4' onClick={() => setShowCreateResume(false)}>
          <form onSubmit={createResume} onClick={e => e.stopPropagation()} className='relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-7'>
            <XIcon className='absolute top-4 right-4 size-5 text-slate-300 hover:text-slate-500 cursor-pointer transition-colors' onClick={() => { setShowCreateResume(false); setTitle(""); }} />
            <div className='flex items-center gap-2 mb-6'>
              <div className='w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center'>
                <PlusIcon className='size-4 text-white' />
              </div>
              <h2 className='text-lg font-semibold text-slate-800'>Create a Resume</h2>
            </div>
            <label className='block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wide'>Resume Title</label>
            <input onChange={e => setTitle(e.target.value)} type='text' placeholder='e.g. Software Engineer Resume' required className='w-full px-4 py-2.5 mb-5 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all' />
            <button className='w-full py-2.5 bg-orange-500 text-white text-sm font-medium rounded-full hover:bg-orange-600 active:scale-95 transition-all duration-200'>
              Create Resume
            </button>
          </form>
        </div>
      )}

      {/* Upload Resume Modal */}
      {showUploadResume && (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4' onClick={() => setShowUploadResume(false)}>
          <form onSubmit={uploadResume} onClick={e => e.stopPropagation()} className='relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-7'>
            <XIcon className='absolute top-4 right-4 size-5 text-slate-300 hover:text-slate-500 cursor-pointer transition-colors' onClick={() => { setShowUploadResume(false); setTitle(""); }} />
            <div className='flex items-center gap-2 mb-6'>
              <div className='w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center'>
                <UploadCloudIcon className='size-4 text-slate-500' />
              </div>
              <h2 className='text-lg font-semibold text-slate-800'>Upload Resume</h2>
            </div>
            <label className='block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wide'>Resume Title</label>
            <input onChange={e => setTitle(e.target.value)} type='text' placeholder='e.g. Product Manager Resume' required className='w-full px-4 py-2.5 mb-4 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all' />
            <label htmlFor='resume-input' className='block cursor-pointer mb-5'>
              <div className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl p-6 transition-all duration-300 ${resume ? 'border-orange-400 bg-orange-50' : 'border-slate-200 hover:border-orange-300 hover:bg-orange-50/50'}`}>
                {resume ? (
                  <>
                    <div className='w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center'>
                      <UploadCloudIcon className='size-4 text-orange-500' />
                    </div>
                    <p className='text-sm font-medium text-orange-600'>{resume.name}</p>
                    <p className='text-xs text-slate-400'>Click to change file</p>
                  </>
                ) : (
                  <>
                    <UploadCloudIcon className='size-10 text-slate-300 stroke-1' />
                    <p className='text-sm text-slate-400'>Click to upload PDF</p>
                    <p className='text-xs text-slate-300'>PDF only · Max 10MB</p>
                  </>
                )}
              </div>
              <input type='file' id='resume-input' accept='.pdf' hidden onChange={e => setResume(e.target.files[0])} />
            </label>
              <button disabled ={isLoading} className='w-full py-2.5 bg-orange-500 text-white text-sm font-medium rounded-full hover:bg-orange-600 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2'>
                {isLoading && <LoaderCircleIcon className='animate-spin size-4 text-white'/>}
                {isLoading ? 'Uploading...' : 'Upload Resume'}
              </button>
          </form>
        </div>
      )}

      {/* Edit Title Modal */}
      {editResumeId && (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4' onClick={() => setEditResumeId(false)}>
          <form onSubmit={editTitle} onClick={e => e.stopPropagation()} className='relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-7'>
            <XIcon className='absolute top-4 right-4 size-5 text-slate-300 hover:text-slate-500 cursor-pointer transition-colors' onClick={() => { setEditResumeId(false); setTitle(""); }} />
            <div className='flex items-center gap-2 mb-6'>
              <div className='w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center'>
                <PencilIcon className='size-4 text-slate-500' />
              </div>
              <h2 className='text-lg font-semibold text-slate-800'>Edit Title</h2>
            </div>
            <label className='block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wide'>Resume Title</label>
            <input onChange={e => setTitle(e.target.value)} type='text' placeholder='Enter resume title' value={title} required className='w-full px-4 py-2.5 mb-5 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all' />
            <button className='w-full py-2.5 bg-orange-500 text-white text-sm font-medium rounded-full hover:bg-orange-600 active:scale-95 transition-all duration-200'>
              Save Changes
            </button>
          </form>
        </div>
      )}

    </div>
  )
}

export default Dashboard