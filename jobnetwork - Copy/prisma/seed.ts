import db from "../src/services/prisma";
import data from "@/data"; // make sure this path points to your job data array

async function main() {
  try {
    const jobData = data
      .filter(
        (job) =>
          job.job_id &&
          job.job_title &&
          job.employer_name &&
          job.job_description
      )
      .map((job) => ({
        job_id: job.job_id,
        job_title: job.job_title,
        employer_name: job.employer_name,
        employer_logo: job.employer_logo || null,
        employer_website: job.employer_website || null,
        job_publisher: job.job_publisher || null,
        job_employment_type: job.job_employment_type || null,
        job_employment_types: Array.isArray(job.job_employment_types)
          ? job.job_employment_types
          : [],
        job_apply_link: job.job_apply_link || null,
        job_apply_is_direct: job.job_apply_is_direct ?? null,
        job_description: job.job_description,
        job_location: job.job_location || null,
      }));

    // ✅ Insert into database
    const result = await db.job.createMany({
      data: jobData,
      //skipDuplicates: true, // optional: avoids errors if job_id already exists
    });

    console.log(`✅ Successfully inserted ${result.count} jobs.`);
  } catch (e) {
    console.error("❌ Error inserting job data:", e);
  } finally {
    await db.$disconnect();
  }
}

main();
