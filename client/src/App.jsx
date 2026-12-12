// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import { useEffect, useState } from "react";

// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";
// import NotFound from "./pages/NotFound";
// import SearchTrain from "./pages/SearchTrain";
// import BookTicket from "./pages/BookTicket";
// import MyBookings from "./pages/MyBookings";
// import AIChat from "./components/AIChat";
// import Preloader from "./components/PreLoader";
// import Background from "./components/Background";
// import AIAssistant from "./pages/user/AIAssistant";
// import RailwayMap from "./pages/user/RailwayMap";
// import Payment from "./components/Payment";

// function AppContent() {
//   const location = useLocation();

//   return (
//     <>
//       {/* <Background /> */}

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/user-dashboard" element={<UserDashboard />} />
//         <Route path="/admin-dashboard" element={<AdminDashboard />} />
//         <Route path="/search-train" element={<SearchTrain />} />
//         <Route path="/book-ticket/:id" element={<BookTicket />} />
//         <Route path="/my-bookings" element={<MyBookings />} />
//         <Route path="/ai-assistant" element={<AIAssistant />} />
//         <Route path="*" element={<NotFound />} />
//         <Route path="/railway-map" element={<RailwayMap />} />
//         <Route path="/payment" element={<Payment />} />
//       </Routes>

//       {location.pathname !== "/ai-assistant" && <AIChat />}
//     </>
//   );
// }

// function App() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 3800);

//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) {
//     return <Preloader />;
//   }

//   return (
//     <BrowserRouter>
//       <AppContent />
//     </BrowserRouter>
//   );
// }

// export default App;



import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import SearchTrain from "./pages/SearchTrain";
import BookTicket from "./pages/BookTicket";
import MyBookings from "./pages/MyBookings";
import AIChat from "./components/AIChat";
import Preloader from "./components/PreLoader";
import AIAssistant from "./pages/user/AIAssistant";
import RailwayMap from "./pages/user/RailwayMap";
import Payment from "./components/Payment";
import "./styles/BackButton.css";

function BackButton() {
  const navigate = useNavigate();

  const handleBack = () => {
    const historyIndex = window.history.state?.idx;

    if (typeof historyIndex === "number" && historyIndex > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <button
      className="global-back-button"
      onClick={handleBack}
      aria-label="Go back"
      title="Go Back"
    >
      <span>←</span>
      <span>Back</span>
    </button>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <>
      <BackButton />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/search-train" element={<SearchTrain />} />
        <Route path="/book-ticket/:id" element={<BookTicket />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/railway-map" element={<RailwayMap />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {location.pathname !== "/ai-assistant" && <AIChat />}
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
