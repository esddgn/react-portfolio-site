import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Shell from "./Shell";
import App from "./App";
import ProjectDetail from "./pages/ProjectDetail";
import BlogDetail from "./pages/BlogDetail";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Shell />,           // <- tek layout
    children: [
      { index: true, element: <App /> },
      { path: "project/:slug", element: <ProjectDetail /> },
      { path: "blog/:slug", element: <BlogDetail /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// PWA (varsa)
if ("serviceWorker" in navigator) {
  import("virtual:pwa-register").then(({ registerSW }) => {
    registerSW({ onNeedRefresh() {}, onOfflineReady() {} });
  });
}
