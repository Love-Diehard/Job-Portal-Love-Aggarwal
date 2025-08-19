// app/actions/filterJobs.ts
"use server"
import db from "@/services/prisma"

import { Prisma } from "@prisma/client/extension"

export async function filterJobs(locationType: string, employmentType: string) {
  const jobs = await db.job.findMany({
    where: {
      AND: [
        locationType !== "All"
          ? { job_employment_types: { has: locationType } }
          : {},
        employmentType !== "All"
          ? { job_employment_type: employmentType }
          : {},
      ],
    },
  })
  return jobs
}
