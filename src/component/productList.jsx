import React, { useEffect, } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../feature/shopCart/productSlice';
import { addToCart } from '../feature/shopCart/cartSlice';

const ProductList = () => {
    const { items: products, status } = useSelector(state => state.product);
    const dispatch = useDispatch();
    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]); 

    if (status === 'loading') {
        return <div>Loading...</div>;
    }
    if (status === 'failed') {
        return <div>Error loading products.</div>;
    }
    if (products.length === 0) {
        return <div>No products available.</div>;
    }
  return (
    <div>
      <h1>Product List</h1>
      <div className="product-list">
        {
            products.map(product => (
                <div className='product-card' key={product.id}>
                    <img src={product.image} alt={product.title} />
                    <h2>{product.title}</h2>
                    <p>Price: ${product.price}</p>
                    <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default ProductList
