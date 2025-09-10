import { Routes, Route } from "react-router-dom";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Dashboard/Home";
import AddNewUserPage from "./pages/Users/AddNewUserPage";
import ViewUsersPage from "./pages/Users/ViewUsersPage";
import AddNewLead from "./components/leads/AddNewLead";
import ViewLead from "./components/leads/ViewLead";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import UserProfiles from "./pages/UserProfiles";
import UserDetailsPage from "./pages/Users/UserDetailsPage";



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
          <AdminRoute><AddNewUserPage /></AdminRoute>
          } />
        <Route path="view-user" element={
          <AdminRoute><ViewUsersPage /></AdminRoute>
          } />
        <Route path="view-user-details" element={
          <AdminRoute><UserDetailsPage /></AdminRoute>
          } />


        {/* Leads */}
        <Route path="add-new-lead" element={<AddNewLead />} />
        <Route path="view-lead" element={<ViewLead />} />

        
      {/* UserProfile */}
      <Route path="profile" element={<UserProfiles />} />
      </Route>


      {/* Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>

  );
}
