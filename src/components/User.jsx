import React from 'react'

const User = () => {

  const arr=[
    {
      user: 'roli'
    },
    {
      user: 'Vivek'
    },
    {
      user: 'Kajal'
    },
  ];
  arr.map(function(elem){
    console.log(elem);
  });

  return (
    <div className="parent">

      {arr.map(function(elem){

        return <h1>{elem/2}</h1>
    })}
    </div>
  )
}

export default User

