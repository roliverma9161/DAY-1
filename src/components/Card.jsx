import React from 'react'

const Card = (props) => {


  return (
    <div className='card'>
        <img src={props.img} alt={props.user} />
        <h1>{props.user}, {props.age}</h1>
        <p1>welcome to our website</p1>
        <button>View Profile</button>
    </div>
  )
}

export default Card
