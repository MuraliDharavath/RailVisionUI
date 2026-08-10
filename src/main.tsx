import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/global.css";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import { CameraProvider } from "./context/CameraProvider";

import App from "./App";
import { theme } from "./theme/theme";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <MantineProvider
        theme={theme}
        defaultColorScheme="dark"
      >
        <Notifications />
       <CameraProvider>

        <App/>

    </CameraProvider>
      </MantineProvider>
    </BrowserRouter>
  </React.StrictMode>
);

