import React from 'react';
import { useState } from 'react';
import { Router } from 'react-router';
import JobDetails from './JobDetails';



function JobCard({ job, onClick }) {
  const [showModal, setShowModal] = useState(false); 
  const [showDetails, setShowDetails] = useState(false);
  const displayDetails = () => {
    setShowDetails(true);
  }
  return (
    <>
    {showDetails ? <JobDetails job={job} setDetails={setShowDetails} onClose={() => setShowDetails(false)} /> : 
      
      <div
      className="job-card bg-white border border-green-300 rounded-xl p-6 cursor-pointer" >
      <div className="text-4xl mb-3">{job.logo}</div>

      <h3 className="font-semibold text-xl mb-1">{job.title}</h3>
      <p className="text-gray-700">{job.company}</p>

      <p className="text-green-600 font-semibold mt-4">{job.salary}</p>

      <button
  onClick={() => setShowModal(true)}
  className="bg-green-600 text-white px-4 py-2 rounded-lg"
>
  Apply Now
</button>
    </div> }
    {showModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
    
    <div className="bg-white p-6 rounded-xl w-[400px]">
      
      <h2 className="text-2xl font-bold mb-4">
        Apply for {job.title}
      </h2>

      <input
        type="text"
        placeholder="Your Name"
        className="w-full border p-2 mb-3 rounded"
      />

      <textarea
        placeholder="Cover Letter"
        className="w-full border p-2 mb-3 rounded"
      />

      <input
        type="file"
        className="mb-3"
      />

      <div className="flex gap-3">

        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Submit
        </button>

        <button
          onClick={() => setShowModal(false)}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Close
        </button>

      </div>

    </div>

  </div>
)}
    
    </>
  );
}


export default JobCard