import React from 'react'
import { useState } from "react";
import img1 from '../assets/Woman/1.jpg'
import img2 from  '../assets/Woman/2.jpg'
import img3  from '../assets/Woman/3.jpg'
import img4 from  '../assets/Woman/4.jpg'
import img5 from '../assets/Woman/5.jpg'
import img6 from '../assets/Woman/6.jpg'

import banner from '../assets/LadiesBanner.gif'

const images = [img1, img2, img3, img4, img5, img6 ];
const price=["1559 INR",
  "1459 INR",
  "1659 INR",
  "1759 INR",
  "1859 INR",
  "1959 INR",
  "2059 INR",
  "2159 INR",
];

const WomensCollection = () => {
  const [cart, setCart] = useState([]);
  const addToCart = (index) => {
    const item = {
      image: images[index],
      price: price[index],
      name: `Women Dress ${index + 1}`
    };

    setCart([...cart, item]);

    alert(`${item.name} added to cart!`);
  };
  return (
    <div className="collectionSection">
      <h2>Ladies Fashion</h2>

      <div className="womenImages">
        {images.map((src, index) => (
          <div
            key={index}
            className="imageCard"
            >
          
            <img src={src} alt={`Woman-${index}`} />
            <p className="price">{price[index]}</p>
            <button className="cartButton" onClick={() => addToCart(index)}>
              Add to Cart
              </button>
          </div>
        )
        )
        }
        </div>
        <div className='banner'>
          <img src={banner} alt='banner'></img>
        </div>
        </div>
  );
};

export default WomensCollection;
