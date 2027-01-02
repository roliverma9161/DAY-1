import React from 'react'
import Card from './components/Card'
import User from './components/User'
function App() {

  const arr=[
    {
      user:'roli',
      age:20
    },
    {
      user:'Vivek',
      age:36
    },
    {
      user:'Kajal',
      age:30
    }
  ];

  arr.map(function(elem){
    console.log(elem.age);
  })

  return (
    <div className="parent"> 
    </div>
  )
}

export default App
