import React from 'react'
import Card from './components/Card'
import User from './components/User'
function App() {

  const arr=[10,20,30];

  return (
    <div className="parent">
      {arr.map(function(elem){
        return <User name={elem}/>
      })}
    </div>
  )
}

export default App
