import { Routes, Route } from "react-router-dom";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Dashboard/Home";
import AddNewUsers from "./components/Users/AddNewUser";
import ViewUsers from "./components/Users/ViewUser";
import AddNewLead from "./components/leads/AddNewLead";
import ViewLead from "./components/leads/ViewLead";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import UserProfiles from "./pages/UserProfiles";
import ViewLeadDetails from "./pages/Leads/ViewLeadDetails";

export default function App() {
  return (
    
    <Routes>
      {/* Auth Pages */}
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />

      {/* Protected Dashboard/Layout */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard default route */}
        <Route index element={<Home />} />

        {/* Users */}
        <Route path="add-new-user" element={
          <AdminRoute><AddNewUsers /></AdminRoute>
          } />
        <Route path="view-user" element={
          <AdminRoute><ViewUsers /></AdminRoute>
          } />

        {/* Leads */}
        <Route path="add-new-lead" element={<AddNewLead />} />
        <Route path="view-lead" element={<ViewLead />} />
        <Route path="lead-details" element={<ViewLeadDetails />} />
      </Route>

      {/* UserProfile */}
      <Route path="profile" element={<UserProfiles />} />

      {/* Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>

  );
}
