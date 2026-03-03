import { combineReducers, configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cartSlice"
const rootReducer = combineReducers({
    carts: cartReducer,
});
export const store = configureStore({
    reducer: rootReducer
})
// typee toàn bộ state
export type RootState = ReturnType<typeof store.getState>
//  type dispatch
export type AppDispatch = typeof store.dispatch
export default store