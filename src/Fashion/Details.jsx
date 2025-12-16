import React from 'react'
import photo from '../assets/photo.jpg'

const Details = () => {
  return (
    <div>
        <div className='yarn'>
        <div className='dake'>
            <img src={photo} alt='image'></img>
        </div>
        <div className='icons'>
            <h3>Contact For Details</h3>
            <p>
            <i class="bi bi-whatsapp"></i> 6302879497
            </p>
            <p>
            <i class="bi bi-envelope"></i> kchenchulakshmi1998@gmail.com
            </p>
            <p>
            <i class="bi bi-instagram"></i> chenchu lakshmi
            </p>
        </div>
    </div>
    </div>
  )
}

export default Details