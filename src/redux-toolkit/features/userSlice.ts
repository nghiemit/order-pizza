import { createSlice } from "@reduxjs/toolkit";

interface Position {
    latitude: number;
    longitude: number;
}

interface UserState {
    username: string;
    status: "idle" | "loading" | "error";
    position: Position | null;
    address: string;
    error: string;
}


const initialState: UserState = {
    username: "",
    status: "idle",
    position: null,
    address: "",
    error: "",
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        updateName: (state, action) => {
            state.username = action.payload
        },
        updateAdress: (state, action) => {
            state.address = action.payload
        },
    }
})
export const { updateName,updateAdress } = userSlice.actions;
export default userSlice.reducer;