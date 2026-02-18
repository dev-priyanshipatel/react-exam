import { configureStore } from "@reduxjs/toolkit";
import reducer from "../features/blog/blogSlice";

 export const store = configureStore({
    reducer :{
        blog : reducer
    }
})