import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import setting, { settingState, setTheme } from "@/redux/store/settingSlice";
import { getData, setData } from "@/utils/localStorage";

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
    matcher: setTheme,
    effect: (_, listenerApi) => {
        const setting = listenerApi.getState().setting;
        setData(setting);
    }
})

const preloadedState = typeof window !== "undefined" ? { setting: { ...settingState, ...getData() } } : undefined;

export const store = configureStore({
    reducer: {
        setting,
    },
    preloadedState,
    middleware: (defaultMiddleware) => defaultMiddleware().prepend(listenerMiddleware.middleware)
})