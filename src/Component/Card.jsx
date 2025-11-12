import React from 'react'

const Card = ({reviews}) => {
 
  return (
    <div  className='main-cards'>
<div>
    <img src={reviews.img} alt="hello" />
</div>

<div>
  {reviews.name}
</div>

<div>
    <p>{reviews.id}</p>
</div>

<div>
    {reviews.job}
</div>

<div>
  {reviews.text}
</div>


 

    </div>
  )
}

export default Card
