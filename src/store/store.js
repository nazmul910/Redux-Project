import { configureStore } from "@reduxjs/toolkit";
import FeedbackReducer from "./features/feedbackSlice"

const store = configureStore({
    reducer:{
        feedback: FeedbackReducer,
    }
})


export default store;