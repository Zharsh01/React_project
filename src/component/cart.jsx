import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { applyTempQuantity, removeFromCart, updateTempQuantity } from '../feature/shopCart/cartSlice';

const Cart = () => {
    const {items: cartItems, totalPrice, tempItems} = useSelector(state => state.cart);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleRemoveFromCart = (id) => {
        // Dispatch an action to remove the item from the cart
        console.log("Removing item with id:", id);
        dispatch(removeFromCart(id));
    }
    const handleQuantityChange = (id, quantity) => {
        dispatch(updateTempQuantity({id, quantity}));
    }
    const handleUpdateQuantity = (id, quantity) => {
        tempItems.forEach(item => {
            dispatch(applyTempQuantity({id: item.id}));

        });
    }
    return (
    <div>
        <div className='cart-header'>
        {
            cartItems.length === 0 ? (
                <h2>Your Cart is Empty</h2>
            ) : (<div className="cart-page-container">
            <h2>Your Shopping Cart</h2>
            {
                cartItems.map(item => (
                    <div className="cart-item" key={item.id}>
                        <img src={item.image} alt={item.title} />
                        <div className="cart-item-details">
                            <h2>{item.title}</h2>
                            <p>Price: ${item.price.toFixed(2)}</p>
                            <div>
                                <input type="number" min="1"  value={tempItems.find((tempItem) => item.id === tempItem.id)?.quantity || item.quantity} 
                                onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))} />
                                <button onClick={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value))}>Update Quantity</button>
                                <button onClick={() => handleRemoveFromCart(item.id)}>Remove</button>
                            </div>
                        </div>
                    </div>
                ))
            }
            <div className="cart-total">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
                <button onClick={() => navigate("/")}>Back to Shop</button>
            </div>
            </div>)
        }
            
        </div>  
    </div>
  )
}

export default Cart
