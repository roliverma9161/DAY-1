import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'
function App() {
  return (
    <div className="parent"> 
      <Navbar/>
      <Card user='Roli'/> 
    </div>
  )
}

export default App
