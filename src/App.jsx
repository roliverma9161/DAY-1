import React from 'react'
import Card from './components/Card'
import User from './components/User'
function App() {

  const arr=[10,99,30];

  arr.map(function(elem){
    console.log('elem');
  });
  return (
    <div className="parent"> 

      {arr.map(function(elem){
        return <h1>{elem/2}</h1>
      })}

    </div>
  )
}

export default App
