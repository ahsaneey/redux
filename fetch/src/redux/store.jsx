import {configureStore} from '@reduxjs/toolkit'
import fetchReducer from './slice/fetchs'

export const store=configureStore({
    reducer:{
        fetchs:fetchReducer
    }
})