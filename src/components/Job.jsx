import React from 'react'
import JobCard from './JobCard'

function Job({ jobs }) {
    
  return (
    <div className='grid grid-cols-3 gap-6 p-10'>
        {jobs.map((job) => (
            <JobCard
                key={job.id}
                company={job.company}
                role={job.role}
                tags={job.tags}
                salary={job.salary}
                location={job.location}
                icons={job.icon}
            />
        ))}
    </div>
  )
}

export default Job