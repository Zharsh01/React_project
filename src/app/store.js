import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../feature/shopCart/productSlice";
import cartReducer from "../feature/shopCart/cartSlice";

const store = configureStore({
    reducer: {
        product: productReducer,
        cart: cartReducer
    }
});

export default store;
