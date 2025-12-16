import React from 'react'
import { useState } from "react";
import m1 from '../assets/Men/1.jpg'
import m2 from  '../assets/Men/2.jpg'
import m3  from '../assets/Men/3.jpg'
import m4 from  '../assets/Men/4.jpg'
import m5 from '../assets/Men/5.jpg'
import m6 from '../assets/Men/6.jpg'

import gents from '../assets/GentsBanner.gif'

const images = [m1,m2,m3,m4,m5,m6 ];
const price=["1559 INR",
  "1459 INR",
  "1659 INR",
  "1859 INR",
  "1859 INR",
  "1759 INR",
  "2859 INR",
  "2159 INR",
];

const Collection = () => {
  const [cart, setCart] = useState([]);
  const addToCart = (index) => {
    const item = {
      image: images[index],
      price: price[index],
      name: `men Shirt ${index + 1}`
    };

    setCart([...cart, item]);

    alert(`${item.name} added to cart!`);
  };
  return (
    <div className="menscollection">
      <h2>Mens fasion</h2>

      <div className="menimages">
        {images.map((src, index) => (
          <div
            key={index}
            className="imageCard"
            >
          
            <img src={src} alt={`Men-${index}`} />
            <p className="price">{price[index]}</p>
            <button className="cartButton" onClick={() => addToCart(index)}>
              Add to Cart
              </button>
          </div>
        )
        )
        }
        </div>
        <div className='menbanner'>
          <img src={gents} alt='banner'></img>
        </div>
        </div>
  );
};




export default Collection