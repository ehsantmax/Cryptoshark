import { createSlice } from "@reduxjs/toolkit";

export const settingState = {
    theme: {
        status: "light"
    },
}

const setting = createSlice({
    name: "setting",
    initialState: settingState,
    reducers: {
        setTheme: (state, { payload }) => {
            state.theme.status = payload
        },
    }
})

export const { setTheme } = setting.actions
export default setting.reducer