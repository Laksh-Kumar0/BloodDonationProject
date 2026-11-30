import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";

const Home = lazy(() => import("../pages/Home/Home"));
const About = lazy(() => import("../pages/About/About"));
const Login = lazy(() => import("../pages/Login/Login"));
const Signup = lazy(() => import("../pages/Signup/Signup"));
const OTPVerify = lazy(() => import("../pages/OTPVerify/OTPVerify"));
const Dashboard = lazy(() => import("../pages/Dashboard/Dashboard"));
const DonorForm = lazy(() => import("../pages/DonorForm/DonorForm"));
const ReceiverForm = lazy(
  () => import("../pages/ReceiverForm/ReceiverForm")
);
const AppointmentReceipt = lazy(
  () => import("../pages/AppointmentReceipt/AppointmentReceipt")
);
const Admin = lazy(() => import("../pages/Admin/Admin"));

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/otp" element={<OTPVerify />} />
    <Route
      path="/dashboard"
      element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      }
    />
    <Route
      path="/donor/register"
      element={
        <PrivateRoute>
          <DonorForm />
        </PrivateRoute>
      }
    />
    <Route
      path="/receiver/request"
      element={
        <PrivateRoute>
          <ReceiverForm />
        </PrivateRoute>
      }
    />
    <Route
      path="/appointment/receipt"
      element={
        <PrivateRoute>
          <AppointmentReceipt />
        </PrivateRoute>
      }
    />
    <Route
      path="/admin"
      element={
        <PrivateRoute roles={["admin"]}>
          <Admin />
        </PrivateRoute>
      }
    />
  </Routes>
);

export default AppRoutes;

