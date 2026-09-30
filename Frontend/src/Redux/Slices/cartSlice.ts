import { createSlice } from "@reduxjs/toolkit";
import { ICartState } from "../services/CartService/cartAbstract";
import { CreateItemsCart, editItemsCart, removeItemsCart } from "../services/CartService/commands/cartCommandHandler";
import { fetchCart, fetchTotalQuantityCartItems, getItemsCart } from "../services/CartService/queries/cartQueryHandler";


// Initial state
const initialState: ICartState = {
    cart: undefined,
    cartItems:[],
    status: 'idle',
    error: null,
    totalQuantity:0,
    successMessage:null,
    statusCode:200,
    selectCategory:[],
    IsRefreshQuantity : true

};











const cartSlice = createSlice({
    name: 'cart',
    initialState:initialState,
    reducers:{
       

    },
    extraReducers:(builder)=>{
       builder.
       //get cart
       addCase(fetchCart.fulfilled,(state ,action)=>{
        state.status = 'succeeded'
        state.cart = action.payload.data
       }).addCase(fetchCart.rejected,(state ,action)=>{
        state.status = 'failed'
        state.error = action.error.message || null
       })
       //create itemcart object
       .addCase(CreateItemsCart.fulfilled,(state,action )=>{
        state.status = 'succeeded'
        state.statusCode = action.payload.statusCode
        state.successMessage = "Cart item processed successfully."
        state.IsRefreshQuantity = true
       }).addCase(CreateItemsCart.rejected,(state ,action)=>{
        state.status = 'failed'
        state.error = action.payload?.message || 'Failed to create cart items';
        state.statusCode = action.payload?.statusCode ||500
       })
       //get items in cart
       .addCase(getItemsCart.fulfilled,(state,action )=>{
        state.status = 'succeeded'
        state.statusCode = action.payload.statusCode
        state.successMessage = "get items successfully"
        state.cartItems = action.payload.data
       }).addCase(getItemsCart.rejected,(state ,action)=>{
        state.status = 'failed'
        state.error = action.payload?.message || 'Failed to get cart items';
        state.statusCode = action.payload?.statusCode ||500
       })
       //edit cartitem (quantity)
       .addCase(editItemsCart.fulfilled,(state,action )=>{
        state.status = 'succeeded'
        state.statusCode = action.payload.statusCode
        state.successMessage = "edit items successfully"
        state.cartItems = action.payload.data
        state.IsRefreshQuantity = true

       }).addCase(editItemsCart.rejected,(state ,action)=>{
        state.status = 'failed'
        state.error = action.payload?.message || 'Failed to edit cart items';
        state.statusCode = action.payload?.statusCode ||500
       })
      //remove cartItem 
       .addCase(removeItemsCart.fulfilled,(state,action )=>{
        state.status = 'succeeded'
        state.statusCode = action.payload.statusCode
        state.successMessage = "remove items successfully"
        state.cartItems = action.payload.data
        state.IsRefreshQuantity = true

       }).addCase(removeItemsCart.rejected,(state ,action)=>{
        state.status = 'failed'
        state.error = action.payload?.message || 'Failed to remove cart items';
        state.statusCode = action.payload?.statusCode ||500
       })
       //get total quantity items
       .addCase(fetchTotalQuantityCartItems.fulfilled,(state,action) =>{
        state.status = 'succeeded'
        state.totalQuantity =action.payload
        state.IsRefreshQuantity = true

       })
       .addCase(fetchTotalQuantityCartItems.rejected,(state,action) =>{
        state.status = 'failed'
        state.error = action.error.message || null
       })
    }
})
export default cartSlice.reducer;