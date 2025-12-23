import React from 'react'
import Job from './components/Job'
import { FaAmazon, FaGoogle, FaApple } from "react-icons/fa"
import { SiDribbble, SiFigma, SiAirbnb } from "react-icons/si"

const App = () => {
   const jobs = [
    {
      id: 1,
      company: "Amazon",
      role: "Senior UI/UX Designer",
      tags: ["Part-Time", "Senior Level"],
      salary: "$120/hr",
      location: "Mumbai, India",
      icon: <FaAmazon className="text-xl" />,
    },
    {
      id: 2,
      company: "Google",
      role: "Graphic Designer",
      tags: ["Part-Time", "Flexible Schedule"],
      salary: "$150-220k",
      location: "Kochi, India",
      icon: <FaGoogle className="text-xl" />,
    },
    {
      id: 3,
      company: "Dribbble",
      role: "Senior Motion Designer",
      tags: ["Contract", "Remote"],
      salary: "$85/hr",
      location: "Chennai, India",
      icon: <SiDribbble className="text-xl" />,
    },
    {
      id: 4,
      company: "Figma",
      role: "UX Designer",
      tags: ["Full-Time", "In Office"],
      salary: "$200-250k",
      location: "Bangalore, India",
      icon: <SiFigma className="text-xl" />,
    },
    {
      id: 5,
      company: "Airbnb",
      role: "Junior UI/UX Designer",
      tags: ["Contract", "Remote"],
      salary: "$100/hr",
      location: "Delhi, India",
      icon: <SiAirbnb className="text-xl" />,
    },
    {
      id: 6,
      company: "Apple",
      role: "Graphic Designer",
      tags: ["Full-Time", "Flexible Schedule"],
      salary: "$85-120k",
      location: "Kerala, India",
      icon: <FaApple className="text-xl" />,
    },
  ]
  return (
   <div>
    <Job jobs={jobs}/>
   </div>
  )
}

export default App