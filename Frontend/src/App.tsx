import { Routes, Route } from "react-router-dom";
import UserRoute from "./routes/UserRoute";
import { LeadProvider } from "./context/LeadContext";
import AdminRoute from "./routes/AdminRoute";
import { Toaster } from 'react-hot-toast';
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Dashboard/Home";
import AddNewUserPage from "./pages/Users/AddNewUserPage";
import ViewUsersPage from "./pages/Users/ViewUsersPage";
import AddNewLead from "./pages/Leads/AddNewLead";
import ViewLead from "./pages/Leads/ViewLead";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import UserProfiles from "./pages/UserProfiles";
import UserDetailsPage from "./pages/Users/UserDetailsPage";
import ViewLeadDetails from "./pages/Leads/ViewLeadDetails";
import UserAttendance from "./pages/Attendance/UserAttendance";
import AttendanceCalendar from "./pages/Attendance/AttendanceCalendar";
import TermsAndConditionsPage from "./pages/Policies/TermsAndConditionsPage";
import PrivacyAndPolicy from "./pages/Policies/PrivacyAndPolicyPage";
import RefundPolicyPage from "./pages/Policies/RefundPolicyPage";
import InvoicesPage from "./pages/Billing/InvoicesPage";
import ReceiptsPage from "./pages/Billing/ReceiptsPage";
import UserWalletPage from "./pages/PaymentPages/UserWalletPage";
import WalletTransactionsPage from "./pages/Reports/WalletTransactionsPage";
import UsersArchiveDetailsPage from "./pages/Users/UsersArchiveDetailsPage";
import ViewUsersArchivePage from "./pages/Users/ViewUsersArchivePage";
import SalaryCalculator from "./pages/Attendance/SalaryCalculator";
import UserPayslips from "./pages/Attendance/UserPayslips";
import PayslipPage from "./pages/Attendance/Payslip";
import GroupsPage from "./pages/Users/GroupsPage";
import GroupDetailPage from "./pages/Users/GroupDetailPage";
import MISReportsPage from "./pages/Reports/MISReportsPage";
import InterimCertificate from "./templates/InterimCertificate";
import InterimSearchReport from "./templates/InterimSearchReport";
import TCRSpecialReportonTitle from "./templates/TCRSpecialReportonTitle";
import TitleCompleteReportCertificate from "./templates/TCRCertificate";
import TitleReportEngine from "./engine/TitleReportEngine";
import VettingTemplate from "./templates/VettingTemplate";
import VettingEngine from "./engine/VettingEngine";



export default function App() {
  return (
    <>
      {/* Toast container */}
      <Toaster position="top-right" reverseOrder={false} />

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
          <Route path="add-new-user" element={<UserRoute><AddNewUserPage /></UserRoute>} />
          <Route path="view-user" element={<UserRoute><ViewUsersPage /></UserRoute>} />
          <Route path="view-user-details" element={<UserRoute><UserDetailsPage /></UserRoute>} />
          <Route path="view-archive" element={<AdminRoute><ViewUsersArchivePage /></AdminRoute>} />
          <Route path="view-archive-details/:id" element={<AdminRoute><UsersArchiveDetailsPage /></AdminRoute>} />
          <Route path="groups" element={<GroupsPage />} />
          <Route path="group-details/:groupId" element={<GroupDetailPage />} />

          {/* Leads */}
          <Route path="add-new-lead" element={<AddNewLead />} />
          <Route path="view-lead" element={<LeadProvider><ViewLead /></LeadProvider>} />
          <Route path="view-lead/:leadid" element={<LeadProvider><ViewLeadDetails /></LeadProvider>} />

          {/* UserProfile */}
          <Route path="profile" element={<UserProfiles />} />

          {/* Billing */}
          <Route path="invoices" element={<InvoicesPage/>} />
          <Route path="receipts" element={<ReceiptsPage/>} />

          {/* Attendance */}
          <Route path="attendance" element={<UserAttendance/>}/>
          <Route path="calendar" element={<AttendanceCalendar/>}/>
          <Route path="salary" element={<SalaryCalculator/>}/>
          <Route path="user-payslip" element={<UserPayslips/>}/>

          {/* Policy */}
          <Route path="terms-conditions" element={<TermsAndConditionsPage/>}/>
          <Route path="privacy-policy" element={<PrivacyAndPolicy/>}/>
          <Route path="refund-policy" element={<RefundPolicyPage/>}/>

          {/* Payment */}
          <Route path="user-wallet" element={<UserWalletPage/>}/>

          {/* Reports */}
          <Route path="wallet-transactions" element={<AdminRoute><WalletTransactionsPage/></AdminRoute>}/>
          <Route path="mis-reports" element={<MISReportsPage/>}/></Route>

          <Route path ="payslip/:payslip_id" element={<PayslipPage/>}/>

          {/* Engines */}
          <Route path="special-report-engine/:leadid" element={<LeadProvider><TitleReportEngine/></LeadProvider>}/>
          <Route path="vetting-report-engine/:leadid" element={<LeadProvider><VettingEngine/></LeadProvider>}/>

          {/* Templates */}
          {/* Interim Search Report */}
          <Route path="interim-certificate/:leadid" element={<LeadProvider><InterimCertificate/></LeadProvider>}/>
          <Route path="interim-search-report/:leadid" element={<LeadProvider><InterimSearchReport/></LeadProvider>}/>
          {/* TCR */}
          <Route path="certificate/:leadid" element={<LeadProvider><TitleCompleteReportCertificate/></LeadProvider>}/>
          <Route path="special-report-on-title/:leadid" element={<LeadProvider><TCRSpecialReportonTitle/></LeadProvider>}/>
          {/* Vetting Report */}
          <Route path="vetting-report/:leadid" element={<LeadProvider><VettingTemplate/></LeadProvider>}/>

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

