
import BookReducer from "../Slice/BookSlice"
import { configureStore } from '@reduxjs/toolkit';

 export const store = configureStore({
           reducer:{
                Books: BookReducer 
           }
    })




