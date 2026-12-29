import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'
function App() {
  return (
    <div className="parent"> 
      <Navbar/>
      <Card user='Roli' age={22} img="https://maacchandigarh.com/uploads/0000/1/2026/08/29/3d-img.jpg"/>
      <Card user='Karishma' age={21} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPjYPyOQwobUGW32hSgigoBdlLhxw5Y4bqxbxzEaW4kHGvDZ4id2PhE_9d&s=10"/>  
    </div>
  )
}

export default App
