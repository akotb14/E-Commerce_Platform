import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { CreateCartItemApi, EditCartItemApi, RemoveCartItemApi } from "../../../../utils/RouteApi";

export interface ICreateItemsCart {
  productId :number,
  selectSize : string,  
  token:string, 

}

export const CreateItemsCart = createAsyncThunk<
  any, 
  ICreateItemsCart, 
  { rejectValue: { message: string ,statusCode:number} } 
>(
  'cart/CreateItemsCart',
  async ({ productId, selectSize, token }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        CreateCartItemApi,
        {
          productID: productId,
          quantity: 1,
          size: selectSize
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        return rejectWithValue({ message: error.response.data.message || 'Failed to create cart item' ,statusCode:error.response.data.statusCode || 400});
      }
      return rejectWithValue({ message: 'Network error or unexpected issue' ,statusCode:500});
    }
  }
);



export interface IEditItemCart{
  cartItemID:number;
  quantity:number;
  token:string;
}


export const editItemsCart = createAsyncThunk<
  any, 
  IEditItemCart, 
  { rejectValue: { message: string ,statusCode:number} } 
>(
  'cart/editItemsCart',
  async ({cartItemID , quantity , token}  , { rejectWithValue }) => {
    try {
      const response = await axios.put(
        EditCartItemApi,
        {
          "cartItemId": cartItemID,
          "quantity": quantity
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        return rejectWithValue({ message: error.response.data.message || 'Failed to edit cart item' ,statusCode:error.response.data.statusCode || 400});
      }
      return rejectWithValue({ message: 'Network error or unexpected issue' ,statusCode:500});
    }
  }
);


export interface IRemoveItemCart{
  cartItemID:number;
  token : string;
}

export const removeItemsCart = createAsyncThunk<
  any, 
  IRemoveItemCart, 
  { rejectValue: { message: string ,statusCode:number} } 
>(
  'cart/removeItemsCart',
  async ({cartItemID  , token}  , { rejectWithValue }) => {
    try {
      const response = await axios.delete(
        RemoveCartItemApi+cartItemID,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        return rejectWithValue({ message: error.response.data.message || 'Failed to remove cart item' ,statusCode:error.response.data.statusCode || 400});
      }
      return rejectWithValue({ message: 'Network error or unexpected issue' ,statusCode:500});
    }
  }
);

