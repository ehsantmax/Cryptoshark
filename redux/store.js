import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import settingReducer, { setTheme } from "@/redux/store/settingSlice";
import { setData } from "@/utils/localStorage";

export const makeStore = () => {
    const listenerMiddleware = createListenerMiddleware();

    listenerMiddleware.startListening({
        actionCreator: setTheme,
        effect: (action, listenerApi) => {
            setData(listenerApi.getState().setting);
        },
    });

    return configureStore({
        reducer: { setting: settingReducer },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().prepend(listenerMiddleware.middleware),
    });
};