import React from 'react';
import CartDetails from './CartDetails';
import './CartDetails.css'

// img: '/images/fruits/mango.jpg'
const fruits = [
  { id: 1, name: 'Apple', price: '₹250/kg', img: '/imag1.jpg' },
  { id: 2, name: 'Banana', price: '₹50/kg', img: '/imag2.jpg' },
  { id: 3, name: 'Mango', price: '₹200/kg', img: '/imag3.jpg' },
  { id: 4, name: 'Orange', price: '₹120/kg', img: '/imag4.jpg' },
  { id: 5, name: 'Grapes', price: '₹180/kg', img: '/imag5.jpg' },
  { id: 6, name: 'Pineapple', price: '₹45/kg', img: '/imag6.jpg' },
  { id: 7, name: 'Watermelon', price: '₹40/kg', img: '/imag7.jpg' },
  { id: 8, name: 'Papaya', price: '₹60/kg', img: '/imag8.jpg' }
];

function FruitStore() {
   const [cart, setCart] = React.useState([]);
   const addToCart = (fruit) => {
    const existingFruit = cart.find((item) => item.id === fruit.id);
    if (existingFruit) {
      setCart(cart.map((item) => item.id === fruit.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...fruit, quantity: 1 }]);
    }
  };
  return (
    <div className="container">
      <h1>Fresh Fruits Store</h1>
      <div className="grid">
        {fruits.map((fruit) => (
          <div key={fruit.id} className="card">
            <img src={fruit.img} alt={fruit.name}/>
            <span className="alt-text">{fruit.name} (Image not available)</span>
            <div className="card-content">
              <p>{fruit.name}</p>
              <p>{fruit.price}</p>
              <button onClick={() => addToCart(fruit)}>Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <CartDetails cart={cart} setCart={setCart} />

    </div>
    );
}
export default FruitStore;