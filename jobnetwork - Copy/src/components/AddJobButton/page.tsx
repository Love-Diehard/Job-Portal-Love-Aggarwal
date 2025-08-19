//@ts-nocheck
"use client"

import { useState, useTransition } from "react"
import { addJobToDB } from "@/app/actions/addJob/page"

export default function AddJobButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const [form, setForm] = useState({
    job_id: "",
    job_title: "",
    employer_name: "",
    employer_logo: "",
    job_location: "",
    job_description: "",
    job_apply_link: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    startTransition(async () => {
      const result = await addJobToDB(form)
      if (result.success) {
        alert("✅ Job posted successfully!")
        setIsOpen(false)
      } else {
        alert("❌ Failed to post job.")
      }
    })
  }

  return (
    <>
      {/* Your styled button */}
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
      >
        + Add Job
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg"
          >
            <h2 className="text-xl font-bold mb-4 text-gray-800">Post a New Job</h2>

            <div className="space-y-3">
              <input name="job_id" value={form.job_id} onChange={handleChange} placeholder="Job ID" className="w-full border p-2 rounded" />
              <input name="job_title" value={form.job_title} onChange={handleChange} placeholder="Job Title" className="w-full border p-2 rounded" />
              <input name="employer_name" value={form.employer_name} onChange={handleChange} placeholder="Employer Name" className="w-full border p-2 rounded" />
              <input name="employer_logo" value={form.employer_logo} onChange={handleChange} placeholder="Employer Logo URL" className="w-full border p-2 rounded" />
              <input name="job_location" value={form.job_location} onChange={handleChange} placeholder="Job Location" className="w-full border p-2 rounded" />
              <textarea name="job_description" value={form.job_description} onChange={handleChange} placeholder="Job Description" className="w-full border p-2 rounded h-24 resize-none" />
              <input name="job_apply_link" value={form.job_apply_link} onChange={handleChange} placeholder="Apply Link" className="w-full border p-2 rounded" />
            </div>

            <button
              onClick={handleSubmit}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              disabled={isPending}
            >
              {isPending ? "Posting..." : "Post Job"}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
