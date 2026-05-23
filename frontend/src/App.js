import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import TourList from "./components/TourList";
import BookingForm from "./components/BookingForm";
import BookingSuccess from "./components/BookingSuccess";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("login"); // login, tours, booking, success
  const [user, setUser] = useState(null);
  const [selectedTour, setSelectedTour] = useState(null);
  const [bookingResult, setBookingResult] = useState(null);

  // Kiểm tra user đã login chưa
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage("tours");
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentPage("tours");
  };

  const handleSelectTour = (tour) => {
    setSelectedTour(tour);
    setCurrentPage("booking");
  };

  const handleBookingComplete = (result) => {
    setBookingResult(result);
    setCurrentPage("success");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setSelectedTour(null);
    setBookingResult(null);
    setCurrentPage("login");
  };

  const handleNewBooking = () => {
    setSelectedTour(null);
    setBookingResult(null);
    setCurrentPage("tours");
  };

  return (
    <div className="App">
      {user && currentPage !== "login" && (
        <header className="header">
          <h1>🌍 Travel Booking</h1>
          <div className="user-info">
            <span>👤 {user.username}</span>
            <button onClick={handleLogout} className="logout-btn">
              Đăng xuất
            </button>
          </div>
        </header>
      )}

      <main className="main-content">
        {currentPage === "login" && (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}
        {currentPage === "tours" && (
          <TourList user={user} onSelectTour={handleSelectTour} />
        )}
        {currentPage === "booking" && (
          <BookingForm
            tour={selectedTour}
            user={user}
            onBookingComplete={handleBookingComplete}
            onCancel={() => setCurrentPage("tours")}
          />
        )}
        {currentPage === "success" && (
          <BookingSuccess
            booking={bookingResult}
            user={user}
            onNewBooking={handleNewBooking}
          />
        )}
      </main>
    </div>
  );
}

export default App;
