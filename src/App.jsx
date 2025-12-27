import { Routes, Route } from "react-router-dom"
import MuiAppBar from "./layout/MuiAppBar"

import Home from "./pages/Home"
import MemberList from "./components/MemberList"
//import PaymentHistory from "./components/PaymentHistory"
import Footer from "./layout/Footer"
import Services from "./pages/Services";
import Login from "./pages/Login";
import Payments from "./pages/Payments"
import MembershipPlans from "./pages/MembershipPlans";
import Attendance from "./pages/Attendance";
import Dashboard from "./pages/Dashboard"



export default function App() {
  return (
    <>
      <MuiAppBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/members" element={<MemberList />} />
        <Route path="/services" element={<Services />} />
        <Route path="/footer" element={<Footer/>} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/membership" element={<MembershipPlans />} />
        

      </Routes>
    </>
  )
}
