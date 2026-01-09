import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route } from "react-router-dom";
import { FolderView } from "./pages/FolderView.jsx";
import { ModalProvider } from "./context/modal-context/modal-context.jsx";
import { ViewProvider } from "./context/view-context/view-context.jsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <ViewProvider>
      <ModalProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<FolderView />} />
            <Route path="folder/:id" element={<FolderView />} />
          </Routes>
        </BrowserRouter>
      </ModalProvider>
    </ViewProvider>
  </QueryClientProvider>
);
