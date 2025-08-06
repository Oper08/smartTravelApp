import { Routes, Route, BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateTrip from "./pages/CreateTrip";
import TripDetails from "./pages/TripDetails";
import PublicPassport from "./pages/PublicPassport";
import RoutePlanner from "./pages/RoutePlanner";

// Новые компоненты
import TravelDocuments from "./components/TripDocuments";
import TripCalendar from "./components/TripCalendar";
import PublicProfile from "./components/PublicProfile";
import FriendsFeed from "./components/FriendsFeed";
import AIAssistant from "./components/AIAssistant";
import TripDocuments from "./components/TripDocuments";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/trip/:id" element={<TripDetails />} />
            <Route path="/passport/:id" element={<PublicPassport />} />
            <Route path="/route-planner" element={<RoutePlanner />} />
            <Route path="/users/:id" element={<PublicProfile />} />

            
            {/* 🔐 Защищённые маршруты */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/create-trip" element={
              <ProtectedRoute>
                <CreateTrip />
              </ProtectedRoute>
            } />
            <Route path="/documents" element={
              <ProtectedRoute>
                <TripDocuments />
              </ProtectedRoute>
            } />
            <Route path="/calendar" element={
              <ProtectedRoute>
                <TripCalendar />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <PublicProfile />
              </ProtectedRoute>
            } />
            <Route path="/friends" element={
              <ProtectedRoute>
                <FriendsFeed />
              </ProtectedRoute>
            } />
            <Route path="/ai-assistant" element={
              <ProtectedRoute>
                <AIAssistant />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
