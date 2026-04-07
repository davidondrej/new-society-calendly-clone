import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getEvent } from "../data/events";
import Calendar from "../components/Calendar";
import TimeSlotList from "../components/TimeSlotList";

export default function BookingPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const event = getEvent(slug || "");

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  if (!event) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center fade-in">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Event not found</h2>
        <Link to="/" className="text-accent-cyan hover:underline">Back to home</Link>
      </div>
    );
  }

  function handleContinue() {
    if (selectedDate && selectedTime) {
      navigate(`/${slug}/confirm`, {
        state: { date: selectedDate, time: selectedTime },
      });
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 fade-in">
      <Link to="/" className="text-text-muted hover:text-text-secondary text-sm inline-flex items-center gap-1 mb-8 no-underline transition-colors">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back
      </Link>

      <div className="glass-static rounded-2xl p-6 mb-8 flex items-center gap-4">
        <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: event.color }} />
        <div>
          <h1 className="text-xl font-semibold text-text-primary">{event.title}</h1>
          <p className="text-text-muted text-sm">{event.duration} min · {event.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-static rounded-2xl p-6">
          <Calendar selectedDate={selectedDate} onSelectDate={(d) => { setSelectedDate(d); setSelectedTime(null); }} />
        </div>

        <div>
          {selectedDate ? (
            <div className="glass-static rounded-2xl p-6">
              <TimeSlotList
                duration={event.duration}
                selectedTime={selectedTime}
                onSelectTime={setSelectedTime}
              />
            </div>
          ) : (
            <div className="glass-static rounded-2xl p-6 flex items-center justify-center h-full">
              <p className="text-text-muted text-sm">Select a date to see available times</p>
            </div>
          )}
        </div>
      </div>

      {selectedDate && selectedTime && (
        <div className="mt-8 text-center fade-in">
          <button onClick={handleContinue} className="gradient-btn text-white font-semibold py-3 px-10 rounded-xl text-sm">
            Continue
          </button>
        </div>
      )}
    </div>
  );
}
