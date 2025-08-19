'use client'

interface JobApplyButtonProps {
  jobId: string;
  userId: string; // TEMPORARY: remove once you implement sessions
}

export default function JobApplyButton({ jobId, userId }: JobApplyButtonProps) {
  const handleSubmit = async () => {
    try {
      const res = await fetch("/api/job/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jobId, userId }), // TEMP: userId passed directly
      });
        console.log("Applying with", { jobId, userId });

      const data = await res.json();

      if (data.success) {
        alert("Job Applied Successfully");
      } else {
        alert("Failed to Apply for Job: " + data.message);
      }
    } catch (error) {
      alert("Error applying to job.");
      console.error(error);
    }
  };

  return (
    <button
      onClick={handleSubmit}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
    >
      Apply
    </button>
  );
}
