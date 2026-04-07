import { useLocation, Navigate } from "react-router-dom";
import ConfirmationCard from "../components/ConfirmationCard";

interface BookingState {
  eventTitle: string;
  duration: number;
  date: string;
  time: string;
  name: string;
  email: string;
}

export default function SuccessPage() {
  const location = useLocation();
  const state = location.state as BookingState | null;

  if (!state) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-lg mx-auto py-16 px-4">
      <ConfirmationCard {...state} />
    </div>
  );
}
