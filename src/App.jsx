import React from 'react'
import { Bookmark } from 'lucide-react'
function App() {
  return (
    <div className="parent"> 
      <div className="card">
        <div className="top">
          <img src="https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"/>
          <button>Save <Bookmark  size={12}/></button>
        </div>
        <div className="center">
          <h3>Amazon <span>5 days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
          <div className="tag">
            <h4>Part Time</h4>
            <h4>Senior Level</h4>
          </div>
        </div>
        <div className="bottom">
           <div>
              <h3>$120/hrs</h3>
              <p>Mumbai, India</p>
            </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  )
}

export default App
