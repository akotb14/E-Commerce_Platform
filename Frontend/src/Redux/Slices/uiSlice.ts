import { createSlice } from "@reduxjs/toolkit";

interface IState{
    searchUI?:boolean;
}

const initialState :  IState ={
    searchUI:false
}




const uiSlice = createSlice({
    name:'UI',
    initialState:initialState,
    reducers:{
        openSearchHandler:(state,action)=>{
            state.searchUI = action.payload;
        },
        
    }
})
export const {openSearchHandler } = uiSlice.actions;
export default uiSlice.reducer;