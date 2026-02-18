import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../../config/firebase/firebase.config";
import { addDoc, collection } from "firebase/firestore";

 export const signup = createAsyncThunk('blog/signup', async ({email, password}) => {
    const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
    return userCredentials.user;
})

export const login = createAsyncThunk('blog/login', async ({email, password}) => {
    const userCredentials = await signInWithEmailAndPassword(auth, email, password);
    return userCredentials.user;
})

export const addNewBlog = createAsyncThunk('blog/addNewBlog', async (input) => {
        const docRef = await addDoc(collection(db, "blogs"),input);
        return {
            id : docRef.id,
            ...input
        }
})

 export const blogSlice = createSlice({
    name: "blog",
    initialState: {
        user : null,
        blogs: []
    },
    reducers: {},
    extraReducers:(builder) => {
        builder.addCase(signup.fulfilled, (state, action) => {
            state.user = action.payload;
        })
        builder.addCase(login.fulfilled, (state, action) => {
            state.user = action.payload;
        })
        builder.addCase(addNewBlog.fulfilled, (state, action) => {
            state.blogs.push(action.payload);
        })
    }
})

export default blogSlice.reducer