import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetCartApi, GetCartItemsApi, GetTotalQuantityCartItemsApi } from "../../../../utils/RouteApi";
import axios from "axios";
import { ICart } from "../cartAbstract";

export interface ICartResponse{
  data: ICart,
  message: string,
   succeeded: boolean,
    statusCode: number,
}

export const fetchCart = createAsyncThunk<ICartResponse ,string>('cart/fetchCart', async (token)=>{
    const response = await axios.get(GetCartApi , {headers:{'Authorization' : `Bearer ${token}`}})
    return response.data
})
export const fetchTotalQuantityCartItems = createAsyncThunk<number ,string>('cart/fetchTotalQuantityCartItems', async (token)=>{
    const response = await axios.get(GetTotalQuantityCartItemsApi , {headers:{'Authorization' : `Bearer ${token}`}})
    return response.data.data
})





export const getItemsCart = createAsyncThunk<
  any, 
  string, 
  { rejectValue: { message: string ,statusCode:number} } 
>(
  'cart/getItemsCart',
  async (token , { rejectWithValue }) => {
    try {
      const response = await axios.get(
        GetCartItemsApi,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        return rejectWithValue({ message: error.response.data.message || 'Failed to get cart item' ,statusCode:error.response.data.statusCode || 400});
      }
      return rejectWithValue({ message: 'Network error or unexpected issue' ,statusCode:500});
    }
  }
);
