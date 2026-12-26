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
        hydrateSettings: (state, action) => ({ ...state, ...action.payload }),
    }
})

export const { setTheme, hydrateSettings } = setting.actions
export default setting.reducer