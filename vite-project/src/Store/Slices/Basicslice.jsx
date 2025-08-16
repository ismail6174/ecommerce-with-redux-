import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios";

const initialState = {
    product: [],
    isloading:false,
    isError:false,
    isSuccess:false,
}


const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
   //actions
    },
    extraReducers:(builder)=>{
        //cases:(pending,fulfill,reject)
        builder.addCase(fetchData.pending,(state,action)=>{
    
          (state.product = []),
          (state.isloading = true),
          (state.isError = false), 
          (state.isSuccess = false);


        });
        builder.addCase(fetchData.fulfilled,(state,action)=>{
              (state.product = action.payload),  //action get data from res.data
          (state.isloading = false),
          (state.isError = false), 
          (state.isSuccess = true);
        });
        builder.addCase(fetchData.rejected,(state,action)=>{
                (state.product = []),
          (state.isloading = false),
          (state.isError = true), 
          (state.isSuccess = false);
        });

    }


})

export const fetchData = createAsyncThunk('products/fetch',async()=>{
    try {
     const response =   await axios.get("https://fakestoreapi.com/products/")
        
// console.log(response.data);
return response.data;

    } catch (error) {
        console.log(error);
        
    }
})


const { actions,reducer} = productSlice;
export default reducer;
