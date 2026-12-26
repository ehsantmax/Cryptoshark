"use client";

import { Provider } from "react-redux";
import { makeStore } from "@/redux/store";
import { hydrateSettings } from "@/redux/store/settingSlice";
import { getData } from "@/utils/localStorage";
import { useState, useEffect } from "react";

export default function Providers({ children }) {
  const [store] = useState(makeStore);
  const [serverState] = useState(() => store.getState()); // قبل از خواندن localStorage

  useEffect(() => {
    const savedSettings = getData();
    if (savedSettings) {
      store.dispatch(hydrateSettings(savedSettings));
    }
  }, [store]);

  return (
    <Provider store={store} serverState={serverState}>
      {children}
    </Provider>
  );
}
