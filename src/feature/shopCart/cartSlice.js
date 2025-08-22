import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    tempItems: [],
    totalPrice: 0
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state, action) {
            const newItem = action.payload;
            const existingItem = state.items.find(item => item.id === newItem.id);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                state.items.push({ ...newItem, quantity: 1 });
            }
            state.tempItems = [...state.items]; 
            state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        },
        updateTempQuantity(state, action) {
            const { id, quantity } = action.payload;
            const existingItem = state.tempItems.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity = quantity;
            }
        },  
        removeFromCart(state, action) {
            const id = action.payload;
            const existingItem = state.items.find(item => item.id === id);
            if (existingItem) {
                state.items = state.items.filter(item => item.id !== id);
                state.totalQuantity -= existingItem.quantity;
            }
            state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        },
        applyTempQuantity(state, action) {
            const {id} = action.payload;
            const tempItem = state.tempItems.find(item => item.id === id);
            const cartItem = state.items.find(item => item.id === id);
            if (tempItem && cartItem) {
                cartItem.quantity = tempItem.quantity;
            }
            state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        },
        
    }
});

export const { addToCart, removeFromCart, updateTempQuantity, applyTempQuantity } = cartSlice.actions;

export default cartSlice.reducer;