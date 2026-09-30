/* eslint-disable @typescript-eslint/no-unused-vars */
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { BrandsApi } from '../../utils/RouteApi';

// Define Category type
interface Brand {
    brandID: number;
    name: string;
}

// Define the initial state type
interface BrandState {
    brands: Brand[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
    selectBrand:number[] ,
    selectSizes:string[]
    sizes:string[]
}

// Initial state
const initialState: BrandState = {
    brands: [],
    status: 'idle',
    error: null,
    selectBrand :[],
    selectSizes :[],
    sizes :['XS','S','M','L','XL','2XL','3XL']
};

// Async action to fetch categories
export const fetchBrands = createAsyncThunk<Brand[]>('brands/fetchBrands', async () => {
  const response = await axios.get(BrandsApi, {
    headers: {
        "Content-Type": "application/json", 
      },
    })
  return response.data.data;
});



const brandSlice = createSlice({
  name: 'brands',
  initialState,
  reducers: {
    selectBrandHandler:(state , action)=>{
        const data = action.payload
        if(data.checked ){
            state.selectBrand.push(Number(data.value))
        }else{
            state.selectBrand = state.selectBrand.filter(e=> e !== Number(data.value))
        }
    },
    selectSizeHandler:(state , action)=>{
      const data = action.payload
      if(data.checked ){
          state.selectSizes.push(data.value)
      }else{
          state.selectSizes = state.selectSizes.filter(e=> e !== data.value)
      }
  }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBrands.fulfilled, (state, action: PayloadAction<Brand[]>) => {
        state.status = 'succeeded';
        state.brands = action.payload;
      })
      .addCase(fetchBrands.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
     
  },
});
export const {selectBrandHandler ,selectSizeHandler} = brandSlice.actions
export default brandSlice.reducer;