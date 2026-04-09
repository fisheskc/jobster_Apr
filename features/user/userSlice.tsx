'use client'
import { useUser } from '@clerk/nextjs'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
// import { useAppDispatch } from '../../app/hooks'
import { useDispatch, useSelector } from 'react-redux'
import axios from "axios";
import { toast } from 'react-toastify'
import customFetch from '@/utils/axios'
import { addUserToLocalStorage, getUserFromLocalStorage,removeUserFromLocalStorage } from '@/utils/localStorage';

// Hook used inside component
// const { user } = useUser()
// Hook used inside component
// const dispatch = useAppDispatch();


// const initialState = {
//     isLoading: false,
//     user: null
// }

const initialState = {
    isLoading: false,
    user: getUserFromLocalStorage()
}

export const registerUser = createAsyncThunk<
  any, // or your User type
  { name: string; email: string; password: string }, { rejectValue: string } // ❗ rejected payload type
>('user/registerUser',
  async (user, thunkAPI) => {
    try {
        const resp = await customFetch.post('/auth/register',user)
        // This is where the user object is going to be located
        return resp.data
        console.log(resp)
    } catch(error) {
        if (axios.isAxiosError(error)) {
            // toast.error(error.response?.data.msg)
            return thunkAPI.rejectWithValue(error.response?.data.msg ?? 'Something went wrong')
        // console.log(error.response)
        }
        return thunkAPI.rejectWithValue('Unknown error')
    }
    // console.log('Register User:', user);
    // thunkAPI.dispatch(setUser(user));
  }
);

export const loginUser = createAsyncThunk<
  any, // or your User type
  { name: string; email: string; password: string }, { rejectValue: string } // ❗ rejected payload type
>('user/loginUser',
  async (credentials, thunkAPI) => {
    try {
        const resp = await customFetch.post('/auth/login',credentials)
        // This is where the user object is going to be located
        return resp.data
        console.log(resp)
    } catch(error) {
        if (axios.isAxiosError(error)) {
            // toast.error(error.response?.data.msg)
            return thunkAPI.rejectWithValue(error.response?.data.msg ?? 'Something went wrong')
        // console.log(error.response)
        }
        return thunkAPI.rejectWithValue('Unknown error')
    }
    // console.log('Register User:', user);
    // thunkAPI.dispatch(setUser(user));
  }
);

// export const loginUser = createAsyncThunk<
//   void, // return type
//   { email: string; password: string } // argument type
// >(  'user/loginUser',
//   async ({ email, password }, thunkAPI) => {
//     console.log('Login User:', email, password);
//     thunkAPI.dispatch(setUser({ email }));
//   }
// );


const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
      state.isLoading = false
    },
    clearUser: (state) => {
      state.user = null
      state.isLoading = false
    },
  },

  extraReducers: (builder) => {
    builder.addCase(registerUser.pending, (state) => {
      state.isLoading = true
      // If we are successful
      // What is going to be in the payload?
      // Whatever we are returning, whatever we have there in the data object
    }).addCase(registerUser.fulfilled, (state, {payload}) => {
      const { user } = payload
        state.isLoading = false
        state.user = payload.user
        addUserToLocalStorage(user)
        // It will be a name property
        toast.success(`Hello there ${user.name}`)
        // If it is rejected
      }).addCase(registerUser.rejected, (state, {payload}) => {
        // If there is a problem
        state.isLoading = false
        if (payload) {
          toast.error(payload)
        }
      }).addCase(loginUser.pending, (state) => {
      state.isLoading = true
       // If we are successful
    // What is going to be in the payload?
    // Whatever we are returning, whatever we have there in the data object
    }).addCase(loginUser.fulfilled, (state, {payload}) => {
      const { user } = payload
        state.isLoading = false
        state.user = payload.user
        addUserToLocalStorage(user)
        // It will be a name property
        toast.success(`Welcome back ${user.name}`)
        // If it is rejected
      }).addCase(loginUser.rejected, (state, {payload}) => {
        // If there is a problem
        state.isLoading = false
        if (payload) {
          toast.error(payload)
        }
      })
  },
});

// const userSlice = createSlice({
//   name: 'user',
//   initialState,
//   reducers: {
//     setUser: (state, action) => {
//       state.user = action.payload;
//       state.isLoading = false;
//     },
//     clearUser: (state) => {
//       state.user = null;
//       state.isLoading = false;
//     },
//   },
// });

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
