

 import React from 'react'
 import { reviews } from './Data'
 import Testimonials from './Component/Testimonial'

 const App = () => {

  
   return (
     <div>
          <div className='main-div' >
            <h1>Our testimonials</h1>
            <div></div>
            <Testimonials  reviews={reviews}/>
          </div>
     </div>
   )
 }
 
 export default App
 