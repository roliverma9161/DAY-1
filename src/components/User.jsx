import React from 'react'

const User = () => {

  const arr=[
    {
      user: 'roli',
      age: 20
    },
    {
      user: 'Vivek',
      age: 21
    },
    {
      user: 'Kajal',
      age: 22
    },
  ];
  arr.map(function(elem){
    console.log(elem.age);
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

