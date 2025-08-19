"use server"

import db from "@/services/prisma"
export async function addJobToDB(data: {
  job_id: string
  job_title: string
  employer_name: string
  employer_logo?: string
  job_location: string
  job_description: string
  job_apply_link: string
}) {
  try {
    const job = await db.job.create({
      data: {
        job_id: data.job_id,
        job_title: data.job_title,
        employer_name: data.employer_name,
        employer_logo: data.employer_logo || "",
        job_location: data.job_location,
        job_description: data.job_description,
        job_apply_link: data.job_apply_link,
      },
    })
    return { success: true, job }
  } catch (error) {
    console.error("Error adding job:", error)
    return { success: false, error: "Failed to add job" }
  }
}
