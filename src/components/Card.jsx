import React from 'react'

const Card = (props) => {

    console.log(props);

  return (
    <div className='card'>
        <img src=""></img>
        <h1>{props.user}</h1>
        <p1>welcome to our website</p1>
        <button>View Profile</button>
    </div>
  )
}

export default Card
