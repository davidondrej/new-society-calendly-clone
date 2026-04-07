import { useState } from "react";

interface Props {
  onSubmit: (data: { name: string; email: string; notes: string }) => void;
}

export default function BookingForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSubmit({ name: name.trim(), email: email.trim(), notes: notes.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 fade-in">
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1.5">
          Name *
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-dark-border text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-purple transition-colors"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1.5">
          Email *
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-dark-border text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-purple transition-colors"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1.5">
          Notes
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Anything you'd like to discuss?"
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-dark-border text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-purple transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        className="gradient-btn text-white font-semibold py-3 px-6 rounded-xl text-sm mt-2"
      >
        Confirm Booking
      </button>
    </form>
  );
}
