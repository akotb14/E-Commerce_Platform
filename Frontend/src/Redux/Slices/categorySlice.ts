import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { CategoriesApi } from '../../utils/RouteApi';

// Define Category type
interface Category {
  categoryID: number;
  name: string;
}

// Define the initial state type
interface CategoryState {
    categories: Category[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
    selectCategory:number[] ,

}

// Initial state
const initialState: CategoryState = {
    categories: [],
    status: 'idle',
    error: null,
    selectCategory:[]
};

// Async action to fetch categories
export const fetchCategories = createAsyncThunk<Category[]>('categories/fetchCategories', async () => {
  const response = await axios.get(CategoriesApi, {
    headers: {
        "Content-Type": "application/json", 
      },
    })
  return response.data.data;
});



const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    selectCategoryHandler:(state , action)=>{
        const data = action.payload
        if(data.checked ){
            state.selectCategory.push(Number(data.value))
        }else{
            state.selectCategory = state.selectCategory.filter(e=> e !== Number(data.value))
        }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<Category[]>) => {
        state.status = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
     
  },
});
export const {selectCategoryHandler} = categorySlice.actions;

export default categorySlice.reducer;