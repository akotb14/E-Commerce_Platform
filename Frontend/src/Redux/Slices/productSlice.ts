import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { productsApi,productApi } from '../../utils/RouteApi';
interface IProductQuery{
    selectCategory?:number[];
    selectBrand?:number[];
    selectSizes?:string[],
    search?:string;
    selectedSort?:string;
    currentPage?:number;
    selectedSortDir?:string;
    pageSize?:number;
    isBestSellers?:boolean;
    isAvailable?:boolean;
}
// Define Product type
export interface Iproduct{
    productID:number;  
    categoryID :number;
    BrandID:number;
    categoryName:string;
    BrandName:string;
    name: string;
    description: string;
    price: number;
    imageURL: string;
    sizes: string[];
    StockQuantity :number;
}
export interface IproductList{
    data: Iproduct[];
    currentPage: number,
    totalCount: number,
    pageSize: number,
    totalPages: number,
    hasPreviousPage: boolean,
    hasNextPage: boolean,
}
// Define the initial state type
interface ProductState {
    products: IproductList ;
    product:Iproduct;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
   

}

// Initial state
const initialState: ProductState = {
    products: {
        data: [],
        currentPage: 0,
        totalCount: 0,
        pageSize: 0,
        totalPages: 0,
        hasPreviousPage: false,
        hasNextPage: false
    },
    
    status: 'idle',
    error: null,
    product: {
        productID:0, 
        categoryID :0,
        BrandID:0,
        categoryName :'',
        BrandName:'',
        name: '',
        description: '',
        price: 0,
        imageURL: '',
        sizes: [],
        StockQuantity :0
    }

};

// Async action to fetch Products
export const fetchProducts = createAsyncThunk<IproductList,IProductQuery>('Products/fetchProducts', async (
    {selectCategory=[],selectBrand=[],selectSizes=[],search='',selectedSort='',currentPage=1,selectedSortDir='',pageSize=5,isAvailable=false,isBestSellers=false},_) => {
    const urlApi = new URLSearchParams();

    if (selectCategory.length > 0) { selectCategory.forEach((element:number) => { urlApi.append("CategoryID", element.toString()); }); }

    if (selectBrand.length > 0) { selectBrand.forEach((element: number ) => { urlApi.append("BrandID", element.toString()); }); }

    if (selectSizes.length > 0) { selectSizes.forEach((element: string) => { urlApi.append("Sizes", element); }); }

    if (search && search !== '') {  urlApi.append("Search", search); }

    if (selectedSort && selectedSort !== '') {
      urlApi.append("Order", selectedSort);
      urlApi.append("OrderDirection", selectedSortDir);
    }
    urlApi.append("PageNumber", currentPage.toString());
    urlApi.append("PageSize", pageSize.toString());
    urlApi.append("IsBestSellers", isAvailable.toString());
    urlApi.append("IsAvailable", isBestSellers.toString());


    const fullUrl = `${productsApi}?${urlApi.toString()}`;

    const response = await axios.get(fullUrl);

  return response.data;
});

export const fetchProduct = createAsyncThunk<Iproduct,number>('Products/fetchProduct', async (id,{rejectWithValue}) => {
  try{  
    const response = await axios.get(productApi+id, {
      headers: {
          "Content-Type": "application/json", 
        },
      })
    return response.data.data;
  } catch (error: any) {
        
    if (error.response &&error.response.data) {
      return rejectWithValue(error.response.data.message); 
    }
    return rejectWithValue(error.message); 
  }
  });

const ProductSlice = createSlice({
  name: 'Products',
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<IproductList>) => {
        state.status = 'succeeded';
        state.products = action.payload;
        
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(fetchProduct.fulfilled, (state, action: PayloadAction<Iproduct>) => {
        state.status = 'succeeded';
        state.product = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
  },
});

export default ProductSlice.reducer;