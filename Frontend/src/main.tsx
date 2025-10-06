import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "swiper/swiper-bundle.css";
import "flatpickr/dist/flatpickr.css";
import App from "./App.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";
import { ThemeProvider } from "./context/ThemeContext.tsx";
import { BrowserRouter } from "react-router-dom"; // <-- Add this
import { PhaseProvider } from "./context/PhaseContext.tsx"
import { UserProvider } from "./context/UserContext.tsx"
import { SelectedUserProvider } from "./context/SelectedUserContext.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PhaseProvider>
      <BrowserRouter>
          <ThemeProvider>
              <AppWrapper>
                <UserProvider>
                  <SelectedUserProvider>
                    <AuthProvider>
                    <App />
                    </AuthProvider>
                  </SelectedUserProvider>
                </UserProvider>
              </AppWrapper>
          </ThemeProvider>
      </BrowserRouter>
    </PhaseProvider>
  </StrictMode>
);

