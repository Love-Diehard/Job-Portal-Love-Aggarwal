// app/search/page.tsx
// @ts-nocheck
import db from "@/services/prisma"
import JobCard from "../../components/JobCard/page"

export default async function SearchPage({
  searchParams,
}: {
  searchParams: {
    q?: string
    location?: string
    type?: string
  }
}) {
  const query = searchParams?.q?.toLowerCase() || ""
  const location = searchParams?.location || "All"
  const type = searchParams?.type || "All"

  const jobs = await db.job.findMany()

  const filteredJobs = jobs.filter((job) => {
    const matchesTitle = job.job_title?.toLowerCase().includes(query)
    const matchesLocation =
      location === "All" || job.job_employment_types?.includes(location)
    const matchesType =
      type === "All" || job.job_employment_type === type

    return matchesTitle && matchesLocation && matchesType
  })

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-white">
        Showing results for:{ }
        <span className="text-blue-600">
          "{query}" {location !== "All" && `in ${location}`}{ }
          {type !== "All" && `as ${type}`}
        </span>
      </h2>

      {filteredJobs.length === 0 ? (
        <p className="text-gray-500">No jobs found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredJobs.map((job) => (
            <JobCard key={job.job_id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}
