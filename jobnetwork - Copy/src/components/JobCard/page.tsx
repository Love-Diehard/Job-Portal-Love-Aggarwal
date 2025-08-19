// components/JobCard.tsx
'use client'

import React from 'react';
import JobApplyButton from '../jobApplyButton/jobApplyButton';

type Job = {
  job_id: string;
  job_title: string;
  employer_name: string;
  employer_logo: string;
  job_location: string;
  job_description: string;
  job_apply_link: string;
};

export default function JobCard({ job }: { job: Job }) {
  // TEMP: Hardcoded user ID (replace this with session/user context)
  const dummyUserId = "64fd42ab8e6cabc123456789"; // Replace with a valid ObjectId from your DB

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-3 hover:shadow-lg transition duration-300">
      <div className="flex gap-4 items-center">
        {job.employer_logo && (
          <img
            src={job.employer_logo}
            alt={job.employer_name}
            className="w-12 h-12 rounded-full object-contain"
          />
        )}
        <div>
          <h2 className="text-xl font-semibold text-black">{job.job_title}</h2>
          <p className="text-black">{job.employer_name}</p>
          <p className="text-sm text-black">{job.job_location}</p>
        </div>
      </div>

      <div className="text-sm text-gray-700 line-clamp-3">{job.job_description}</div>

      {/* Pass jobId and userId */}
      <JobApplyButton jobId={job.job_id} userId={dummyUserId} />
    </div>
  );
}
