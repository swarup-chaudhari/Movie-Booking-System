import React from "react";
import MyHeader from "./Componenets/MyHeader";
import "bootstrap/dist/css/bootstrap.min.css";
import MovieCard from "./Pages/MovieCard";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MovieDetails from "./Pages/MovieDetails";
import SeatSelection from "./Pages/SeatSelection";
import BookingSummary from "./Pages/BookingSummary";
import SuccessPage from "./Pages/SuccessPage";
import Upcoming from "./Pages/Upcoming";
import LoginPage from "./Pages/LoginPage";
import ConcertsPage from "./Pages/ConcertsPage";
import ConcertDetails from "./Pages/ConcertDetails";
import ConcertsSeatSelection from "./Pages/ConcertsSeatSelection";
import ConcertBooking from "./Pages/ConcertBooking";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <MyHeader />
        <Routes>
          <Route path="/" element={<MovieCard />}></Route>
          <Route path="/movies/:id" element={<MovieDetails />}></Route>
          <Route path="/movies/:id/seats" element={<SeatSelection />}></Route>
          <Route path="/booking-summary" element={<BookingSummary />}></Route>
          <Route path="/booking-success" element={<SuccessPage />}></Route>
          <Route path="/upcoming" element={<Upcoming />}></Route>
          <Route path="/loginpage" element={<LoginPage />}></Route>
          <Route path="/concerts" element={<ConcertsPage />}></Route>
          <Route path="/concert/:id" element={<ConcertDetails />}></Route>
          <Route
            path="/concerts/:id/seats"
            element={<ConcertsSeatSelection />}
          ></Route>
          <Route path="/concert-booking/:id" element={<ConcertBooking />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
