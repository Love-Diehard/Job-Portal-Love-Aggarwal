//@ts-nocheck
import JobCard from "@/components/JobCard/page";
import db from "@/services/prisma";
import header from "@/components/header/page";

export default async function Home() {
  const jobs = await db.job.findMany({ take: 30 }); // Use actual DB

  return (
    <main>
      <header />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <JobCard key={job.job_id} job={job} />
        ))}
      </div>
    </main>
  );
}
