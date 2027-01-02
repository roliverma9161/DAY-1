import React from 'react'
import Card from './components/Card'
import User from './components/User'
function App() {

  const jobOpenings = [
  {
    brandlogo: "https://logo.clearbit.com/google.com",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/microsoft.com",
    name: "Microsoft",
    datePosted: "10 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Hyderabad, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/amazon.com",
    name: "Amazon",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/meta.com",
    name: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$55/hour",
    location: "Gurugram, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/apple.com",
    name: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/netflix.com",
    name: "Netflix",
    datePosted: "4 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$58/hour",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/nvidia.com",
    name: "NVIDIA",
    datePosted: "2 weeks ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Pune, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/adobe.com",
    name: "Adobe",
    datePosted: "6 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hour",
    location: "Noida, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/ibm.com",
    name: "IBM",
    datePosted: "3 weeks ago",
    post: "Cloud Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$52/hour",
    location: "Hyderabad, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/oracle.com",
    name: "Oracle",
    datePosted: "10 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$62/hour",
    location: "Bangalore, India",
  },
];

console.log(jobOpenings);
  return (
    <div className="parent">
      {jobOpenings.map(function(elem){
        return <h1>{elem.name}</h1>
      })}
    </div>
  )
}

export default App
