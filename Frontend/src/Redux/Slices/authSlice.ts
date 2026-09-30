import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { loginApi } from "../../utils/RouteApi";

interface IUser {
    email: string;
    password?: string;
    fullName?: string;
    userName?: string;
    phone?: string;
    confirmPassword?: string;
    address?:string;
}

interface authState {
    User:IUser,
    accessToken:string,
    refreshToken:string,
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

const initialState :authState ={ 
    User:
    {
    email: '',
    password: '',
    fullName: '',
    userName: '',
    phone: '',
    confirmPassword: '',
    address:''
},
    accessToken:'',
    refreshToken:'',
    status: 'idle',
    error: null,
}



export const login = createAsyncThunk<any,IUser>('auth/login', async (userData,{ rejectWithValue })=>{
   
    try {
        const response = await axios.post(loginApi, userData, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        return response.data;
      } catch (error: any) {
        
        if (error.response &&error.response.data) {
          return rejectWithValue(error.response.data.message); 
        }
        return rejectWithValue(error.message); 
      }
    
})



const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers:{},
    extraReducers: (builder)=>{
        builder.addCase(login.fulfilled,(state , action)=>{
            state.status = 'succeeded'
            state.accessToken = action.payload.data.accessToken
            state.refreshToken = action.payload.data.refreshToken.tokenString
            state.error = null;
        }).addCase(login.rejected , (state,action)=>{
            state.status = 'failed';
            state.error = action.error.message || null;
        })
    }

})

export default authSlice.reducer;