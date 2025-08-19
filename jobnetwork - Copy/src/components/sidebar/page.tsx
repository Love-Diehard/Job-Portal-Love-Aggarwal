// app/components/JobSidebar.tsx
"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

export default function JobSidebar() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [location, setLocation] = useState(searchParams.get("location") || "All")
  const [employment, setEmployment] = useState(searchParams.get("type") || "All")
  const [query, setQuery] = useState(searchParams.get("q") || "")

  const handleFilter = () => {
    const params = new URLSearchParams()

    if (query) params.set("q", query)
    if (location !== "All") params.set("location", location)
    if (employment !== "All") params.set("type", employment)

    router.push(`/search?${params.toString()}`)
  }

  return (
    <div className="w-64 p-4 border rounded-md shadow-md space-y-6">
      <div>
        <label className="block mb-2">
          <span className="text-sm font-semibold">Search Keyword</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full mt-1 px-2 py-1 border rounded"
            placeholder="e.g. frontend"
          />
        </label>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Location Type</h2>
        {["All", "Remote", "On-site", "Hybrid"].map((type) => (
          <label key={type} className="block">
            <input
              type="radio"
              name="location"
              value={type}
              checked={location === type}
              onChange={() => setLocation(type)}
              className="mr-2"
            />
            {type}
          </label>
        ))}
      </div>

      <div>
        <h2 className="font-semibold mb-2">Employment Type</h2>
        {["All", "Full-time", "Part-time"].map((type) => (
          <label key={type} className="block">
            <input
              type="radio"
              name="employment"
              value={type}
              checked={employment === type}
              onChange={() => setEmployment(type)}
              className="mr-2"
            />
            {type}
          </label>
        ))}
      </div>

      <button
        onClick={handleFilter}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Apply Filters
      </button>
    </div>
  )
}
