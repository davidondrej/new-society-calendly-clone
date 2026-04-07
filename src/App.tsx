import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BookingPage from "./pages/BookingPage";
import ConfirmPage from "./pages/ConfirmPage";
import SuccessPage from "./pages/SuccessPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark-bg bg-mesh">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/:slug" element={<BookingPage />} />
          <Route path="/:slug/confirm" element={<ConfirmPage />} />
          <Route path="/booked" element={<SuccessPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
